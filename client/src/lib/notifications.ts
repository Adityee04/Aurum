// Notifications polling client using HTTP
type NotificationCallback = (notification: any) => void;
const callbacks = new Set<NotificationCallback>();
let pollingInterval: NodeJS.Timeout | null = null;

export function initNotifications(userId: string, onNotification: NotificationCallback) {
  callbacks.add(onNotification);

  // Poll for new notifications every 5 seconds
  if (!pollingInterval) {
    pollingInterval = setInterval(async () => {
      try {
        const response = await fetch(`/api/notifications`, {
          headers: { "x-user-id": userId },
        });
        if (response.ok) {
          const notifications = await response.json();
          if (Array.isArray(notifications)) {
            notifications.forEach(notif => {
              callbacks.forEach(cb => cb(notif));
            });
          }
        }
      } catch (error) {
        console.error("Error polling notifications:", error);
      }
    }, 5000);
  }
}

export function closeNotifications() {
  if (pollingInterval) {
    clearInterval(pollingInterval);
    pollingInterval = null;
  }
  callbacks.clear();
}

export function unsubscribeNotifications(callback: NotificationCallback) {
  callbacks.delete(callback);
}
