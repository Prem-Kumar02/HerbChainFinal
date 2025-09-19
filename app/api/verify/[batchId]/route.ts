import { NextResponse } from "next/server";
import { QRCodeGenerator } from "@/lib/qr-generator";

export async function GET(
  request: Request,
  { params }: { params: { batchId: string } }
) {
  try {
    const generator = QRCodeGenerator.getInstance();
    const result = await generator.verifyQRCode(
      Buffer.from(JSON.stringify({ batchId: params.batchId })).toString(
        "base64"
      )
    );

    if (!result.isValid) {
      return NextResponse.json({ error: "Batch not found" }, { status: 404 });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Verification error:", error);
    return NextResponse.json(
      { error: "Failed to verify batch" },
      { status: 500 }
    );
  }
}
