import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: NextRequest) {
  try {
    const { image } = await req.json();

    if (!image) {
      return NextResponse.json({ error: "No image data provided" }, { status: 400 });
    }

    // Parse the base64 string
    const match = image.match(/^data:image\/(\w+);base64,(.+)$/);
    if (!match) {
      return NextResponse.json({ error: "Invalid image format" }, { status: 400 });
    }

    const ext = match[1];
    const base64Data = match[2];
    const buffer = Buffer.from(base64Data, "base64");

    // We will save it specifically as profile_picture.jpg so the portfolio displays it
    const publicDir = path.join(process.cwd(), "public");
    
    // Ensure public directory exists
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }

    const filePath = path.join(publicDir, "profile_picture.jpg");
    
    // Write the file to disk synchronously
    fs.writeFileSync(filePath, buffer);

    return NextResponse.json({ 
      success: true, 
      url: `/profile_picture.jpg?v=${Date.now()}` 
    });
  } catch (error: any) {
    console.error("Backend Image Upload Error:", error);
    return NextResponse.json(
      { error: "Failed to upload and save image: " + error.message },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    const filePath = path.join(process.cwd(), "public", "profile_picture.jpg");
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Backend Image Reset Error:", error);
    return NextResponse.json(
      { error: "Failed to reset image: " + error.message },
      { status: 500 }
    );
  }
}
