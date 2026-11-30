// Arquivo para estabelecer a conexão
import { io } from "socket.io-client";

// Endereço do Backend
const SOCKET_URL = "http://localhost:3000";

export const socket = io(SOCKET_URL, {
  // Não conectar automaticamente
  autoConnect: false,
});
