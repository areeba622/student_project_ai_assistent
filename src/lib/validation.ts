import type { Project } from "./types";

export function validateProject(input: Partial<Project>) {
  const errors: Record<string, string> = {};
  if (!input.name?.trim()) errors.name = "Project name is required.";
  else if (input.name.trim().length > 100) errors.name = "Project name must be 100 characters or fewer.";
  if (!input.description?.trim()) errors.description = "Project description is required.";
  else if (input.description.trim().length > 2000) errors.description = "Description must be 2,000 characters or fewer.";
  if (!input.techStack?.length) errors.techStack = "Add at least one technology.";
  if (!input.teamSize || !Number.isInteger(input.teamSize) || input.teamSize < 1 || input.teamSize > 100) errors.teamSize = "Team size must be a positive whole number.";
  return errors;
}

export function isValidProject(input: unknown): input is Project {
  if (!input || typeof input !== "object") return false;
  const project = input as Partial<Project>;
  return Object.keys(validateProject(project)).length === 0;
}
