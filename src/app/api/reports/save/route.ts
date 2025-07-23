import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import Report from "@/models/Report";
import { dbConnect } from "@/lib/mongoose";

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { topic, clarifications, report } = await req.json();

  await dbConnect();
  const saved = await Report.create({
    userId,
    topic,
    clarifications,
    report,
    createdAt: new Date(),
  });

  return NextResponse.json(saved);
}