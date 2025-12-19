import { useEffect } from "react";
import { io } from "socket.io-client";

export const useSocket = (userId: string) => {
  useEffect(() => {
    if (!userId) return;

    const socket = io(import.meta.env.VITE_SOCKET_URL, {
      withCredentials: true,
    });

    socket.emit("join", userId);

    socket.on("task:assigned", (data) => {
      alert(`Assigned: ${data.title}`);
    });

    socket.on("task:updated", () => {
      window.location.reload();
    });

    return () => socket.disconnect();
  }, [userId]);
};
