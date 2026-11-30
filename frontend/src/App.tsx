import { type FormEvent, useEffect, useState } from "react";
import { socket } from "./services/socket";

interface ChatMessage {
  id: string;
  socketId: string;
  username: string;
  content: string;
  createdAt: string;
}

function App() {
  const [connected, setConnected] = useState(socket.connected);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [content, setContent] = useState("");

  const username = "Visitante";

  useEffect(() => {
    function onConnect() {
      setConnected(true);
    }

    function onDisconnect() {
      setConnected(false);
    }

    function onNewMessage(message: ChatMessage) {
      setMessages((previousMessages) => [...previousMessages, message]);
    }

    function onConnectError(error: Error) {
      console.error("Erro de conexão:", error.message);
    }

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("newMessage", onNewMessage);
    socket.on("connect_error", onConnectError);

    socket.connect();

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("newMessage", onNewMessage);
      socket.off("connect_error", onConnectError);

      socket.disconnect();
    };
  }, []);

  function handleSendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedContent = content.trim();

    if (!trimmedContent || !connected) {
      return;
    }

    socket.emit("sendMessage", {
      username,
      content: trimmedContent,
    });

    setContent("");
  }

  return (
    <main>
      <h1>RealTime Chat</h1>

      <p>Status: {connected ? "Conectado" : "Desconectado"}</p>

      <section>
        <h2>Mensagens</h2>

        {messages.map((message) => (
          <article key={message.id}>
            <strong>{message.username}</strong>

            <p>{message.content}</p>

            <small>{new Date(message.createdAt).toLocaleTimeString()}</small>
          </article>
        ))}
      </section>

      <form onSubmit={handleSendMessage}>
        <input
          type="text"
          placeholder="Digite sua mensagem..."
          value={content}
          onChange={(event) => setContent(event.target.value)}
          maxLength={500}
          disabled={!connected}
        />

        <button type="submit" disabled={!connected || !content.trim()}>
          Enviar
        </button>
      </form>
    </main>
  );
}

export default App;
