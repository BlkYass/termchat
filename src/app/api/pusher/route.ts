import Pusher from "pusher";
import { NextRequest, NextResponse } from "next/server";

const pusher = new Pusher({
  appId:   process.env.PUSHER_APP_ID!,
  key:     process.env.PUSHER_KEY!,
  secret:  process.env.PUSHER_SECRET!,
  cluster: process.env.PUSHER_CLUSTER!,
  useTLS:  true,
});

export async function POST(req: NextRequest) {
  const { room, sender, cipher, id, ts } = await req.json();
  if (!room || !sender || !cipher) {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
  await pusher.trigger(`room-${room}`, "msg", { sender, cipher, id, ts });
  return NextResponse.json({ ok: true });
}
