import { receiveMessages } from "./sqs";
import { handleEvent } from "./gameStore";

let processedIds = new Set(); // 👈 evita repetir

export async function consumeQueue() {
  const messages = await receiveMessages();

  for (const msg of messages) {
    if (processedIds.has(msg.MessageId)) continue;

    const body = JSON.parse(msg.Body);

    console.log("Processando:", body);

    handleEvent(body);

    processedIds.add(msg.MessageId);
  }
}