export type Project = { name: string; description: string; techStack: string[]; teamSize: number; deadline?: string };
export type ProjectPlan = { overview: string; targetUsers: string[]; coreFeatures: string[]; modules: string[]; developmentOrder: string[]; technicalConsiderations: string[] };
export type ChatMessage = { role: "user" | "assistant"; content: string };
