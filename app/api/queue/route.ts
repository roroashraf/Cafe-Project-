import { NextResponse } from "next/server";
import { getQueue, addToQueue } from "../data";

// POST → Customer joins queue
export async function POST(req: Request) {
  const { customerId } = await req.json();
  if (!customerId) return NextResponse.json({ error: "customerId is required" }, { status: 400 });

  addToQueue(customerId);

  return NextResponse.json({ success: true, queue: getQueue() });
}

export async function GET() {
  return NextResponse.json({ queue: getQueue() });
}
