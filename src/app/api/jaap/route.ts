import { NextRequest, NextResponse } from "next/server";

// This is a mock server-side counter. In a real application, you would replace this
// with a database like Firestore or a persistent key-value store.
let serverCount = 0; 

export async function GET() {
  return NextResponse.json({ count: serverCount });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { delta } = body;
    const d = Number(delta) || 0;
    
    // Ensure the count doesn't go below zero
    serverCount = Math.max(0, serverCount + d);
    
    return NextResponse.json({ count: serverCount });
  } catch (error) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
