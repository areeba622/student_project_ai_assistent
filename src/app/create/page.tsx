"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import type { Project, ProjectPlan } from "@/lib/types";
import { validateProject } from "@/lib/validation";

export default function CreatePage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", description: "", techStack: "", teamSize: "1", deadline: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [requestError, setRequestError] = useState("");
  const [loading, setLoading] = useState(false);
  const update = (key: string, value: string) => setForm((current) => ({ ...current, [key]: value }));

  async function submit(event: FormEvent) {
    event.preventDefault();
    const project: Project = { name: form.name.trim(), description: form.description.trim(), techStack: form.techStack.split(",").map((item) => item.trim()).filter(Boolean), teamSize: Number(form.teamSize), deadline: form.deadline || undefined };
    const fieldErrors = validateProject(project);
    setErrors(fieldErrors);
    setRequestError("");
    if (Object.keys(fieldErrors).length) return;
    setLoading(true);
    try {
      const response = await fetch("/api/project-plan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(project) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Something went wrong while generating your plan.");
      sessionStorage.setItem("student-project", JSON.stringify({ project, plan: result.plan as ProjectPlan }));
      router.push("/project");
    } catch (error) {
      setRequestError(error instanceof Error ? error.message : "Something went wrong while generating your plan.");
    } finally { setLoading(false); }
  }

  return <div className="app-shell">
    <nav className="app-nav"><Link className="brand" href="/"><span className="brand-mark">SP</span> Student Project Assistant</Link><Link className="text-link" href="/">← Back home</Link></nav>
    <main className="create-layout">
      <div className="form-intro"><p className="eyebrow">/ CREATE PROJECT</p><h1>Start with the <em>basics.</em></h1><p>Give us enough context to create a useful first plan. You can ask questions and refine your direction in the workspace.</p></div>
      <form className="project-form" onSubmit={submit} noValidate>
        <div className="field"><label htmlFor="name">Project name</label><input id="name" value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="e.g. Student Expense Tracker" />{errors.name && <span className="field-error">{errors.name}</span>}</div>
        <div className="field"><label htmlFor="description">Project description</label><textarea id="description" value={form.description} onChange={(e) => update("description", e.target.value)} placeholder="What are you building, and what problem does it solve?" />{errors.description && <span className="field-error">{errors.description}</span>}</div>
        <div className="field"><label htmlFor="techStack">Technology stack</label><input id="techStack" value={form.techStack} onChange={(e) => update("techStack", e.target.value)} placeholder="Next.js, JavaScript, MongoDB" /><small>Separate technologies with commas.</small>{errors.techStack && <span className="field-error">{errors.techStack}</span>}</div>
        <div className="field"><label htmlFor="teamSize">Team size</label><input id="teamSize" type="number" min="1" max="100" value={form.teamSize} onChange={(e) => update("teamSize", e.target.value)} />{errors.teamSize && <span className="field-error">{errors.teamSize}</span>}</div>
        <div className="field"><label htmlFor="deadline">Project deadline <small>(optional)</small></label><input id="deadline" type="date" value={form.deadline} onChange={(e) => update("deadline", e.target.value)} /></div>
        {requestError && <div className="form-error" role="alert">{requestError}</div>}
        <button className="button button-primary form-submit" type="submit" disabled={loading}>{loading ? "Building your plan…" : "Generate project plan →"}</button>
      </form>
    </main>
  </div>;
}
