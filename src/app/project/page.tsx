"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { ChatMessage, Project, ProjectPlan } from "@/lib/types";

const suggestions = ["What should I build first?", "What database entities do I need?", "What APIs should I create?", "Explain my project architecture."];

function Plan({ plan }: { plan: ProjectPlan }) {
  const sections: [string, string | string[], boolean][] = [["Project overview", plan.overview, false], ["Target users", plan.targetUsers, false], ["Core features", plan.coreFeatures, true], ["Suggested modules", plan.modules, true], ["Development order", plan.developmentOrder, true], ["Technical considerations", plan.technicalConsiderations, true]];
  return <div className="plan-content">{sections.map(([title, content, list]) => <section className="plan-section" key={title}><h3>{title}</h3>{list ? (title === "Development order" ? <ol>{(content as string[]).map((item) => <li key={item}>{item}</li>)}</ol> : <ul>{(content as string[]).map((item) => <li key={item}>{item}</li>)}</ul>) : <p>{content as string}</p>}</section>)}</div>;
}

export default function ProjectPage() {
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [plan, setPlan] = useState<ProjectPlan | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const loadWorkspace = () => {
      const saved = sessionStorage.getItem("student-project");
      if (!saved) { router.replace("/create"); return; }
      try { const parsed = JSON.parse(saved); setProject(parsed.project); setPlan(parsed.plan); } catch { router.replace("/create"); }
    };
    queueMicrotask(loadWorkspace);
  }, [router]);

  async function ask(content: string) {
    const trimmed = content.trim();
    if (!trimmed || !project || !plan || loading) return;
    const nextMessages = [...messages, { role: "user" as const, content: trimmed }];
    setMessages(nextMessages); setInput(""); setError(""); setLoading(true);
    try {
      const response = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ project, projectPlan: plan, messages: nextMessages }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Something went wrong while contacting the AI.");
      setMessages([...nextMessages, { role: "assistant", content: result.reply }]);
    } catch (err) { setError(err instanceof Error ? err.message : "Something went wrong while contacting the AI."); }
    finally { setLoading(false); }
  }
  function submit(event: FormEvent) { event.preventDefault(); void ask(input); }
  if (!project || !plan) return <div className="app-shell"><div className="plan-loading">Loading workspace…</div></div>;
  return <div className="app-shell">
    <nav className="app-nav"><Link className="brand" href="/"><span className="brand-mark">SP</span> Student Project Assistant</Link><div className="app-nav-actions"><Link className="text-link" href="/create">New project</Link></div></nav>
    <main className="workspace">
      <header className="workspace-header"><div><p className="eyebrow">/ PROJECT WORKSPACE</p><h1>{project.name}</h1><div className="meta"><span>{project.techStack.join(" · ")}</span><span>Team of {project.teamSize}</span>{project.deadline && <span>Deadline: {new Date(`${project.deadline}T00:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>}</div></div><Link className="button button-quiet" href="/create">New project ↗</Link></header>
      <div className="workspace-grid"><section className="panel"><div className="panel-heading"><h2>AI generated plan</h2><span>PLAN / 01</span></div><Plan plan={plan} /></section>
        <section className="panel chat-panel"><div className="panel-heading"><h2>AI assistant</h2><span>PROJECT CONTEXT ON</span></div><div className="chat-messages" aria-live="polite">{!messages.length && <div className="chat-empty"><p className="eyebrow">READY WHEN YOU ARE</p><h3>What are you working on?</h3><p>Ask a question about your project. I’ll use your plan, stack, and constraints to give a focused answer.</p><div className="suggestions">{suggestions.map((suggestion) => <button className="suggestion" key={suggestion} onClick={() => void ask(suggestion)}>{suggestion} <span>→</span></button>)}</div></div>}{messages.map((message, index) => <div className={`message ${message.role}`} key={`${message.role}-${index}`}><div className="message-label">{message.role === "user" ? "YOU" : "AI"}</div><div className="message-bubble">{message.content}</div></div>)}{loading && <div className="thinking">AI is thinking…</div>}{error && <div className="form-error" role="alert">{error}</div>}</div><form className="chat-form" onSubmit={submit}><textarea aria-label="Ask about your project" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void ask(input); } }} placeholder="Ask about your project…" rows={1} disabled={loading} /><button className="send-button" aria-label="Send message" type="submit" disabled={loading || !input.trim()}>↑</button></form></section>
      </div>
    </main>
  </div>;
}
