// WebSocket notifications client
let ws: WebSocket | null = null;
let reconnectAttempts = 0;
const MAX_RECONNECT_ATTEMPTS = 5;

type NotificationCallback = (notification: any) => void;
const callbacks = new Set<NotificationCallback>();

export function initNotifications(userId: string, onNotification: NotificationCallback) {
  if (ws) return; // Already connected

  callbacks.add(onNotification);
  
  const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
  const wsUrl = `${protocol}//${window.location.host}/ws?userId=${userId}`;

  ws = new WebSocket(wsUrl);

  ws.onopen = () => {
    console.log("Connected to notifications");
    reconnectAttempts = 0;
  };

  ws.onmessage = (event) => {
    const notification = JSON.parse(event.data);
    callbacks.forEach(cb => cb(notification));
  };

  ws.onerror = (error) => {
    console.error("WebSocket error:", error);
  };

  ws.onclose = () => {
    console.log("Disconnected from notifications");
    ws = null;
    if (reconnectAttempts < MAX_RECONNECT_ATTEMPTS) {
      reconnectAttempts++;
      setTimeout(() => {
        initNotifications(userId, onNotification);
      }, 2000 * reconnectAttempts);
    }
  };
}

export function closeNotifications() {
  if (ws) {
    ws.close();
    ws = null;
  }
  callbacks.clear();
}

export function unsubscribeNotifications(callback: NotificationCallback) {
  callbacks.delete(callback);
}
