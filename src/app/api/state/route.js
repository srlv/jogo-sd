import { getState } from "@/lib/gameStore";
import { consumeQueue } from "@/lib/consume";

export async function GET() {
  await consumeQueue(); // 👈 ESSA LINHA É A CHAVE

  return Response.json(getState());
}