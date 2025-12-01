// WebSocket server for real-time notifications
import type { Server as HTTPServer } from "http";
import { WebSocketServer, WebSocket } from "ws";

interface ClientConnection {
  userId: string;
  ws: WebSocket;
}

const clients = new Map<string, ClientConnection[]>();

export function setupWebSocket(httpServer: HTTPServer) {
  const wss = new WebSocketServer({ server: httpServer });

  wss.on("connection", (ws, req) => {
    const url = new URL(req.url || "", `http://${req.headers.host}`);
    const userId = url.searchParams.get("userId");

    if (!userId) {
      ws.close(1008, "No userId provided");
      return;
    }

    console.log(`User ${userId} connected to WebSocket`);

    if (!clients.has(userId)) {
      clients.set(userId, []);
    }
    clients.get(userId)!.push({ userId, ws });

    ws.on("close", () => {
      const userClients = clients.get(userId);
      if (userClients) {
        const index = userClients.findIndex(c => c.ws === ws);
        if (index > -1) {
          userClients.splice(index, 1);
        }
        if (userClients.length === 0) {
          clients.delete(userId);
        }
      }
      console.log(`User ${userId} disconnected`);
    });

    ws.on("error", (error) => {
      console.error("WebSocket error:", error);
    });
  });

  return {
    sendNotification: (userId: string, notification: any) => {
      const userClients = clients.get(userId);
      if (userClients) {
        const message = JSON.stringify(notification);
        userClients.forEach(({ ws }) => {
          if (ws.readyState === WebSocket.OPEN) {
            ws.send(message);
          }
        });
      }
    },
    broadcastNotification: (notification: any) => {
      const message = JSON.stringify(notification);
      clients.forEach((userClients) => {
        userClients.forEach(({ ws }) => {
          if (ws.readyState === WebSocket.OPEN) {
            ws.send(message);
          }
        });
      });
    },
  };
}
