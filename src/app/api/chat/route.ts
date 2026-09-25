import { NextResponse } from "next/server";
import { buildChatPrompt } from "@/lib/prompts";
import { generateGeminiText } from "@/lib/gemini";
import type { ChatMessage, Project, ProjectPlan } from "@/lib/types";
import { isValidProject } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json() as { project?: Project; projectPlan?: ProjectPlan; messages?: ChatMessage[] };
    const latest = body.messages?.at(-1);
    if (!body.project || !isValidProject(body.project) || !body.projectPlan || !latest?.content?.trim() || !Array.isArray(body.messages)) return NextResponse.json({ error: "Please provide a valid project and question." }, { status: 400 });
    if (body.messages.length > 30) return NextResponse.json({ error: "This conversation is too long. Start a new project to continue." }, { status: 400 });
    const reply = await generateGeminiText(buildChatPrompt(body.project, body.projectPlan, body.messages));
    return NextResponse.json({ reply });
  } catch (error) {
    if (error instanceof Error && error.message === "GEMINI_NOT_CONFIGURED") return NextResponse.json({ error: "AI service is not configured. Please check the server configuration." }, { status: 503 });
    console.error("Chat request failed", error);
    return NextResponse.json({ error: "Something went wrong while contacting the AI. Please try again." }, { status: 502 });
  }
}
