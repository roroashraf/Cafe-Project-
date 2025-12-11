import { NextResponse } from "next/server";
import { getQueue, getTotalTables, getOccupiedTables, setTotalTables, setOccupiedTables } from "../data";

export async function GET() {
  const totalTables = getTotalTables();
  const occupiedTables = getOccupiedTables();
  const availableTables = totalTables - occupiedTables;

  return NextResponse.json({
    totalTables,
    occupiedTables,
    availableTables,
    isFull: availableTables <= 0,
    waitListCount: getQueue().length,
  });
}

export async function POST(req: Request) {
  const body = await req.json();

  if (body.totalTables !== undefined) setTotalTables(body.totalTables);
  if (body.occupiedTables !== undefined) setOccupiedTables(body.occupiedTables);

  return NextResponse.json({
    success: true,
    totalTables: getTotalTables(),
    occupiedTables: getOccupiedTables(),
  });
}
