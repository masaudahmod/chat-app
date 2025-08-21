import { NextResponse } from "next/server";

interface GeminiResponse {
  candidates: { content: { parts: { text: string }[] } }[];
  error?: { message: string; code?: number };
}

// Environment variable validation
const apiKey = process.env.AI_API_KEY;
if (!apiKey) {
  throw new Error("Missing AI_API_KEY environment variable");
}

const headers = new Headers({
  "x-goog-api-key": apiKey,
  "Content-Type": "application/json",
});

export async function POST(request: Request) {
  try {
    // Parse and validate request body
    if (!request.body) {
      return NextResponse.json(
        { error: "Invalid request", details: "Request body is required." },
        { status: 400 }
      );
    }
    const body = await request.json();
    const { prompt } = body;
    if (
      !prompt ||
      typeof prompt !== "string" ||
      prompt.length < 1 ||
      prompt.length > 1000
    ) {
      return NextResponse.json(
        {
          error: "Invalid request",
          details:
            "Prompt is required and must be between 1 and 1000 characters.",
        },
        { status: 400 }
      );
    }

    // Make request to google studio api
    // const aiResponse = await fetch('https://api.google.com/v1/chat/completions', {
    const aiResponse = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      }
    );

    if (!aiResponse.ok) {
      const errorData = (await aiResponse
        .json()
        .catch(() => ({}))) as GeminiResponse;
      return NextResponse.json(
        {
          error: "Open AI API request failed",
          details: errorData.error?.message || aiResponse.statusText,
        },
        { status: aiResponse.status }
      );
    }

    const data: GeminiResponse = await aiResponse.json();
    
    if (!data.candidates?.[0]?.content?.parts?.[0]?.text) {
      throw new Error("Unexpected AI API response format");
    }

    const responseText = data.candidates[0].content.parts[0].text;
    return NextResponse.json({ response: responseText }, { status: 200 });
  } catch (error) {
    console.error("Error processing request:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export const dynamic = "force-dynamic"; // Ensure this API route is always fresh
