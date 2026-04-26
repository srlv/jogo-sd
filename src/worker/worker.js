import { receiveMessages, deleteMessage } from "../lib/sqs.js";
import { handleEvent } from "../lib/gameStore.js";

async function startWorker() {
  console.log("Worker rodando...");

  while (true) {
    const messages = await receiveMessages();

    for (const msg of messages) {
      const body = JSON.parse(msg.Body);

      console.log("Evento recebido:", body);

      handleEvent(body);

      await deleteMessage(msg.ReceiptHandle);
    }
  }
}

startWorker();