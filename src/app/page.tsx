import Link from "next/link";

const steps = [
  ["01", "Describe", "Tell the assistant about your project idea, stack, and constraints."],
  ["02", "Plan", "Get a focused breakdown of features, modules, and a practical build order."],
  ["03", "Ask", "Chat with an AI mentor that understands your project context."],
];

export default function Home() {
  return (
    <main>
      <nav className="site-nav">
        <Link className="brand" href="/">
          <span className="brand-mark">SP</span>
          Student Project Assistant
        </Link>
        <Link className="nav-link" href="/create">Open workspace <span aria-hidden="true">↗</span></Link>
      </nav>

      <section className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> A practical AI mentor for student builders</p>
          <h1>Turn your project idea into a <em>clear plan.</em></h1>
          <p className="hero-description">
            Plan your semester project, understand what to build, and get unstuck with an assistant that keeps your actual project in context.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/create">Start a Project <span aria-hidden="true">→</span></Link>
            <a className="button button-quiet" href="#how-it-works">See how it works <span aria-hidden="true">↓</span></a>
          </div>
          <p className="hero-note"><span>✦</span> No account required · Your work stays in this session</p>
        </div>
        <div className="hero-card" aria-label="Example project plan preview">
          <div className="card-toolbar"><span className="window-dots"><i /><i /><i /></span><span className="toolbar-label">PROJECT / OVERVIEW</span><span className="toolbar-action">•••</span></div>
          <div className="preview-body">
            <p className="preview-kicker">AI GENERATED PLAN</p>
            <h2>Student Expense Tracker</h2>
            <p className="preview-text">A focused workspace for turning everyday spending into useful insights.</p>
            <div className="preview-grid">
              <div><span className="mini-label">CORE FEATURES</span><strong>05</strong></div>
              <div><span className="mini-label">MODULES</span><strong>04</strong></div>
              <div><span className="mini-label">BUILD ORDER</span><strong>08</strong></div>
            </div>
            <div className="preview-list"><span>01</span> Define the expense data model <b>✓</b></div>
            <div className="preview-list"><span>02</span> Build the core expense flow <b>→</b></div>
            <div className="preview-list muted"><span>03</span> Add categories and reports <b>○</b></div>
          </div>
        </div>
      </section>

      <section className="how-section shell" id="how-it-works">
        <div className="section-heading"><p className="eyebrow">A simpler starting point</p><h2>From blank page to <em>next step.</em></h2></div>
        <div className="steps">{steps.map(([number, title, text]) => <div className="step" key={number}><span className="step-number">{number}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
      </section>
      <footer className="site-footer shell"><span>Student Project Assistant</span><span>Built for clearer thinking.</span></footer>
    </main>
  );
}
