import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongoose";
import Report from "@/models/Report";
import { auth } from "@clerk/nextjs/server";


export async function DELETE(
  req: Request,
  context: { params: { id: string } }
) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await dbConnect();
  const deleted = await Report.findOneAndDelete({ _id: context.params.id, userId });
  if (!deleted) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json({ success: true });
}