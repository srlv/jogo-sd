import { sendMessage } from "@/lib/sqs";

export async function POST() {
  await sendMessage({ type: "PASS" });

  return Response.json({ ok: true });
}