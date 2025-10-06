import { io } from "socket.io-client"

const socket = io('http://localhost:5000', {  // Changed from 5000 to 3000
  transports: ['websocket', 'polling'],
  withCredentials: true
});

socket.on('connect', () => {
  console.log('✅ Connected to Socket.IO server:', socket.id);
});

socket.on('connect_error', (error) => {
  console.log(' Connection error:', error.message);
});

export default socket;