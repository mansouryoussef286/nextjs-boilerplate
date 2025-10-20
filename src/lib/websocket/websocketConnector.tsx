// components/SocketConnector.tsx

"use client"; // 👈 Required for hooks like useAuth

import { useEffect } from "react";
import { useAuth } from "@clerk/nextjs";
import { websocketManager } from "./websocketManager";

export default function WebsocketConnector() {
  const { isSignedIn, userId, getToken } = useAuth();

  useEffect(() => {
    // console.log("use effect triggerred");
    // console.log('userId', userId);
    // console.log('isSignedIn', isSignedIn);

    if (isSignedIn && userId) {
      const connect = async () => {
        try {
          const token = await getToken();

          if (token) {
            // console.log("Connecting socket via manager...");
            websocketManager.init(userId, token);
          } else {
            // console.log("Auth token missing, cannot connect socket.");
          }
        } catch (error) {
          // console.error("Failed to get token or connect socket:", error);
        }
      };

      connect();
    }
    else websocketManager.cleanup();

    return websocketManager.cleanup;
  }, [isSignedIn, userId]);

  return null;
}