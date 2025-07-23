import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import Report from "@/models/Report";
import { dbConnect } from "@/lib/mongoose";

export async function GET() {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await dbConnect();
  const reports = await Report.find({ userId }).sort({ createdAt: -1 });
  return NextResponse.json(reports);
}