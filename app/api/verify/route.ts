// app/api/verify/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const encoded = searchParams.get("data");

    if (!encoded) {
      return NextResponse.json({ error: "Missing data" }, { status: 400 });
    }

    // Decode Base64 -> JSON
    const decoded = Buffer.from(encoded, "base64").toString("utf-8");
    const payload = JSON.parse(decoded);

    // Example: batchId
    const batchId = payload.batchId;

    // Lookup in DB
    // const batch = await db.collection("batches").findOne({ id: batchId });

    return NextResponse.json({ success: true, payload });
  } catch (err) {
    return NextResponse.json({ error: "Invalid QR code" }, { status: 400 });
  }
}
