import "dotenv/config";
import "reflect-metadata";
import app from "./app";
import database from "./config/database.config";
import { createServer } from "node:http";
import { initializeSocket } from "./socket/socket.server";

const PORT = Number(process.env.PORT ?? 3000);

// Criação do servidor HTTP
const httpServer = createServer(app);

// Inicialização do Socket.IO
initializeSocket(httpServer);

async function startServer(): Promise<void> {
  try {
    await database.initialize();

    console.log("Conexão com MySQL estabelecida!");

    httpServer.listen(PORT, () => {
      console.log(`Servidor HTTP rodando na porta ${PORT}`);
    });
  } catch (error) {
    console.error("Erro ao iniciar a aplicação:", error);

    if (database.isInitialized) {
      await database.destroy();
    }

    process.exitCode = 1;
  }
}

void startServer();
