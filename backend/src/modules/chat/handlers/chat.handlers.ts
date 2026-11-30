import { randomUUID } from "node:crypto";
import { Server, Socket } from "socket.io";
import { ChatMessage } from "../types/chat-message.type";

interface SendMessagePayload {
  username: string;
  content: string;
}

export function registerChatHandlers(io: Server, socket: Socket): void {
  socket.on("sendMessage", (payload: unknown) => {
    if (!payload || typeof payload !== "object") {
      return;
    }

    const data = payload as Partial<SendMessagePayload>;

    if (typeof data.username !== "string" || typeof data.content !== "string") {
      return;
    }

    const username = data.username.trim();
    const content = data.content.trim();

    if (
      username.length === 0 ||
      username.length > 30 ||
      content.length === 0 ||
      content.length > 500
    ) {
      return;
    }

    const message: ChatMessage = {
      id: randomUUID(),
      socketId: socket.id,
      username,
      content,
      createdAt: new Date().toISOString(),
    };

    io.emit("newMessage", message);
  });
}
