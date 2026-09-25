import type { ChatMessage, Project, ProjectPlan } from "./types";

export function buildProjectPlanPrompt(project: Project) {
  return `You are a software project planning assistant for university students. Turn the project information below into a realistic, concise development plan. Keep recommendations appropriate for a student project and do not introduce complex enterprise architecture. Do not generate source code.

Return ONLY valid JSON matching this exact shape: {"overview":"string","targetUsers":["string"],"coreFeatures":["string"],"modules":["string"],"developmentOrder":["string"],"technicalConsiderations":["string"]}. Use 1 short overview, and 3-7 concise items per list.

Project name: ${project.name}
Description: ${project.description}
Technology stack: ${project.techStack.join(", ")}
Team size: ${project.teamSize}
Deadline: ${project.deadline || "Not specified"}`;
}

export function buildChatPrompt(project: Project, plan: ProjectPlan, messages: ChatMessage[]) {
  const history = messages.map((message) => `${message.role === "user" ? "Student" : "Mentor"}: ${message.content}`).join("\n");
  return `You are a practical software project mentor for a university student. Answer the student's latest question using the project context below. Keep advice concise, actionable, and student-level. Explain recommendations and distinguish suggestions from requirements. Do not assume technologies not listed. Do not generate large blocks of source code unless explicitly requested.

PROJECT
Name: ${project.name}
Description: ${project.description}
Stack: ${project.techStack.join(", ")}
Team size: ${project.teamSize}
Deadline: ${project.deadline || "Not specified"}

GENERATED PLAN
${JSON.stringify(plan)}

CONVERSATION
${history}`;
}
