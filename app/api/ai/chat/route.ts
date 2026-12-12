
import { NextResponse } from "next/server";
import type { CopilotMessage } from "@/lib/ai/types";
import { HOSPITAL_COPILOT_SYSTEM_PROMPT } from "@/lib/ai/prompts";


export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    if (
      !body ||
      typeof body !== "object" ||
      !("messages" in body) ||
      !Array.isArray(body.messages)
    ) {
      return NextResponse.json(
        { error: "A messages array is required." },
        { status: 400 }
      );
    }

    const messages = body.messages as CopilotMessage[];

    if (
      messages.length === 0 ||
      messages.length > 20 ||
      messages.some(
        (message) =>
          !message ||
          typeof message.content !== "string" ||
          !["user", "assistant"].includes(message.role) ||
          message.content.trim().length === 0 ||
          message.content.length > 4000
      )
    ) {
      return NextResponse.json(
        { error: "Invalid messages. Limit: 20 messages, 4,000 characters each." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      message:
        "The Hospital Family Copilot API is connected. AI provider integration and authentication are the next steps.",
      systemPromptConfigured: Boolean(
        HOSPITAL_COPILOT_SYSTEM_PROMPT.trim()
      ),
      receivedMessages: messages.length,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }
}
