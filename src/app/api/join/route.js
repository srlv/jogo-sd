import { sendMessage } from "@/lib/sqs";

export async function POST(req) {
  const { name } = await req.json();

  await sendMessage({ type: "JOIN", name });

  return Response.json({ ok: true });
}