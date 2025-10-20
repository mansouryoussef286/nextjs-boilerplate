import { io, Socket } from "socket.io-client";

type Notification = {message: string};
type NotificationCallback = (notification: Notification) => void;

class WebsocketManager {
  private socket: Socket | null = null;
  private static instance: WebsocketManager;
  private subscribers: NotificationCallback[] = [];

  private constructor() {}

  public static getInstance(): WebsocketManager {
    if (!WebsocketManager.instance) {
      WebsocketManager.instance = new WebsocketManager();
    }
    return WebsocketManager.instance;
  }

  public init(userId: string, token: string): Socket {
    if (this.socket && this.socket.connected) {
      console.log("⚡ Socket already connected");
      return this.socket;
    }

    // If disconnected or null, create a new one
    if (!this.socket || !this.socket.connected) {
      this.socket = io(process.env.NEXT_PUBLIC_WS_URL!, {
        auth: { token },
        query: { userId },
        transports: ["websocket"],
      });

      this.setupListeners();
    }

    return this.socket;
  }

  private setupListeners() {
    if (!this.socket) return;

    this.socket.on("connect", () => {
      console.log("✅ Connected to WebSocket server");
    });

    this.socket.on("disconnect", (reason) => {
      console.log("❌ Disconnected:", reason);
    });

    this.socket.on("notification", (notification: Notification) => {
      console.log("🔔 New notification:", notification);
      this.notifySubscribers(notification);
    });
  }

  public getSocket(): Socket | null {
    return this.socket;
  }

  public cleanup() {
    if (this && this.socket) {
      // Remove all listeners from the socket instance
      this.socket.off();
      this.socket.disconnect();
      this.socket = null; // reset the private variable
      console.log("🧹 Socket cleaned up and reset");
    }
  }

  public subscribe(callback: NotificationCallback): () => void {
    // Add the callback to the list of subscribers
    this.subscribers.push(callback);
    console.log(`✅ New subscriber added. Total: ${this.subscribers.length}`);

    // Return a function that removes the callback when called
    return () => {
      this.subscribers = this.subscribers.filter(sub => sub !== callback);
      console.log(`❌ Subscriber removed. Total: ${this.subscribers.length}`);
    };
  }

  private notifySubscribers(notification: Notification) {
    this.subscribers.forEach((callback) => {
      try {
        callback(notification);
      } catch (error) {
        console.error("Error invoking subscriber callback:", error);
      }
    });
  }
}

// Export a single instance for easy use across the app
export const websocketManager = WebsocketManager.getInstance();
