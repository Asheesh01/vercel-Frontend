import { io } from "socket.io-client";

const socket = io(import.meta.env.VITE_APP_BACKEND_URL, {
  transports: ["polling"], // Render/Vercel free tiers don’t support native WebSockets
  withCredentials: true,
  reconnectionAttempts: 5, // optional: auto-reconnect up to 5 times
  reconnectionDelay: 2000, // optional: wait 2s before each retry
});

socket.on("connect", () => {
  console.log(" Connected to Socket.IO server:", socket.id);
});

socket.on("connect_error", (error) => {
  console.error(" Socket connection error:", error.message);
});

export default socket;
