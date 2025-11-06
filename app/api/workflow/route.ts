import { NextResponse } from "next/server";
import { workflowJson } from "@/lib/workflow";

export async function GET() {
  return new NextResponse(workflowJson, {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=60"
    }
  });
}
