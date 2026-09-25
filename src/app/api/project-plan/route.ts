import { NextResponse } from "next/server";
import { buildProjectPlanPrompt } from "@/lib/prompts";
import { generateGeminiText } from "@/lib/gemini";
import { validateProject } from "@/lib/validation";
import type { Project, ProjectPlan } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const project = await request.json() as Project;
    const errors = validateProject(project);
    if (Object.keys(errors).length) return NextResponse.json({ error: "Please check the project details and try again.", fields: errors }, { status: 400 });
    const text = await generateGeminiText(buildProjectPlanPrompt(project), true);
    let plan: ProjectPlan;
    try { plan = JSON.parse(text) as ProjectPlan; } catch { return NextResponse.json({ error: "We couldn't understand the generated plan. Please try again." }, { status: 502 }); }
    if (!plan.overview || !Array.isArray(plan.coreFeatures) || !Array.isArray(plan.developmentOrder)) return NextResponse.json({ error: "We couldn't understand the generated plan. Please try again." }, { status: 502 });
    return NextResponse.json({ plan });
  } catch (error) {
    if (error instanceof Error && error.message === "GEMINI_NOT_CONFIGURED") return NextResponse.json({ error: "AI service is not configured. Please check the server configuration." }, { status: 503 });
    console.error("Project plan request failed", error);
    return NextResponse.json({ error: "Something went wrong while contacting the AI. Please try again." }, { status: 502 });
  }
}
