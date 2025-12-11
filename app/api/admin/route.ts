import { NextResponse } from "next/server";
import { getQueue, removeFromQueue, getTotalTables, getOccupiedTables, setTotalTables, setOccupiedTables } from "../data";

export async function GET() {
  return NextResponse.json({
    totalTables: getTotalTables(),
    occupiedTables: getOccupiedTables(),
    queue: getQueue(),
  });
}

export async function POST(req: Request) {
  const { action, totalTables: newTotal, occupiedTables: newOccupied } = await req.json();

  switch (action) {
    case "updateStatus":
      if (newTotal !== undefined) setTotalTables(newTotal);
      if (newOccupied !== undefined) setOccupiedTables(newOccupied);
      break;

    case "nextCustomer":
      removeFromQueue();
      break;

    case "clearQueue":
      while (getQueue().length > 0) removeFromQueue();
      break;

    default:
      return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }

  return NextResponse.json({
    success: true,
    totalTables: getTotalTables(),
    occupiedTables: getOccupiedTables(),
    queue: getQueue(),
  });
}


