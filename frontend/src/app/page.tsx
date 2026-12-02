 "use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight, ArrowUpRight, ArrowRight, AudioLines, Bot, Command,
  Github, Linkedin, Menu, Moon, Search, Send, Sparkles, X, Zap,
  Activity, ShieldCheck, Layers3, Terminal, Orbit, ExternalLink
} from "lucide-react";

const WorldScene = dynamic(() => import("@/components/WorldScene"), { ssr: false });

const projects = [
  {
    number: "01", name: "Sahasra AI", type: "DEPLOYED · HEALTHCARE AI",
    description: "A healthcare discovery and enterprise data assistant connecting natural-language questions to real operational knowledge.",
    tags: ["FastAPI", "LLM", "SQL", "Agentic workflows"], status: "IN PRODUCTION",
    color: "blue", metric: "LIVE SYSTEM"
  },
  {
    number: "02", name: "Kestrel", type: "BUILDING · AI ENGINEERING",
    description: "An evidence-grounded AI engineering digital twin: retrieval, agent workflows, evaluation and observability in one system.",
    tags: ["LangGraph", "RAG", "Evaluation", "LLMOps"], status: "IN DEVELOPMENT",
    color: "violet", metric: "CORE PLATFORM"
  },
  {
    number: "03", name: "GovLake AI", type: "IN DEVELOPMENT · AI GOVERNANCE",
    description: "An autonomous governance and algorithmic audit workspace for inspecting AI assets, policies and model risks.",
    tags: ["AI Governance", "Audit", "FastAPI", "Streamlit"], status: "IN DEVELOPMENT",
    color: "mint", metric: "RESEARCH BUILD"
  },
];

const suggestions = [
  "How was Sahasra AI architected?",
  "Explain the RAG pipeline in Kestrel",
  "What evaluation metrics are implemented?",
  "What are the engineering trade-offs?"
];

function SearchExperience({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 120);
    else { setQuery(""); setAnswer(""); setError(""); }
  }, [open]);

  async function ask(q = query) {
    if (!q.trim() || busy) return;
    setQuery(q); setAnswer(""); setError(""); setBusy(true);
    try {
      const endpoint = `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/chat/stream`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q })
      });
      if (!res.ok) throw new Error(`Kestrel API returned ${res.status}.`);
      if (!res.body) throw new Error("The API returned an empty response stream.");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        setAnswer(prev => prev + decoder.decode(value, { stream: true }));
      }
    } catch (e) {
      setError("I couldn't reach the Kestrel AI service. Start your FastAPI backend on port 8000 and try again.");
    } finally { setBusy(false); }
  }

  return (
    <AnimatePresence>
      {open && <motion.div className="search-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
        <motion.section className="search-panel" initial={{ opacity: 0, y: 24, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: .98 }} transition={{ duration: .25 }} role="dialog" aria-modal="true" aria-label="Ask Kestrel AI search">
          <div className="search-panel-top">
            <div className="ai-mark"><Sparkles size={15}/></div>
            <div><div className="eyebrow">KESTREL INTELLIGENCE / 01</div><h2>Ask the engineering twin.</h2></div>
            <button className="icon-button" onClick={onClose} aria-label="Close"><X size={18}/></button>
          </div>
          <p className="search-explain">Search projects, architecture, technical decisions and engineering evidence using natural language.</p>
          <form className="ask-input" onSubmit={e => { e.preventDefault(); ask(); }}>
            <Search size={18}/>
            <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} placeholder="Ask about systems, projects, decisions…" />
            <button type="submit" disabled={!query.trim() || busy}><Send size={16}/></button>
          </form>
          {!answer && !busy && <div className="suggestion-area"><span className="eyebrow">TRY ASKING</span><div className="suggestions">{suggestions.map(s => <button key={s} onClick={() => ask(s)}>{s}<ArrowUpRight size={13}/></button>)}</div></div>}
          {(busy || answer || error) && <div className="answer-area">
            <div className="answer-label"><span className="live-dot"/>{busy ? "RETRIEVING KNOWLEDGE" : "KESTREL RESPONSE"}</div>
            {busy && !answer ? <div className="thinking"><i/><i/><i/><span>Tracing relevant engineering context…</span></div> : null}
            {answer && <div className="answer-copy">{answer}{busy && <span className="cursor-blink">▍</span>}</div>}
            {error && <div className="error-copy">{error}</div>}
            {!busy && answer && <div className="grounding-note"><ShieldCheck size={13}/> Answers are served by the connected Kestrel API. Verify important details against project evidence.</div>}
            <button className="reset-search" onClick={() => { setAnswer(""); setError(""); setQuery(""); inputRef.current?.focus(); }}>Ask another question <ArrowRight size={13}/></button>
          </div>}
          <div className="search-panel-foot"><span><span className="live-dot"/> AI SEARCH AVAILABLE</span><span>ESC TO CLOSE · ENTER TO ASK</span></div>
        </motion.section>
      </motion.div>}
    </AnimatePresence>
  );
}

export default function Home() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"night" | "dawn">("night");
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
    };
    const progress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScroll(max > 0 ? window.scrollY / max : 0);
    };
    const key = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearchOpen(true); } if (e.key === "Escape") setSearchOpen(false); };
    window.addEventListener("mousemove", move); window.addEventListener("scroll", progress); window.addEventListener("keydown", key);
    progress();
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("scroll", progress); window.removeEventListener("keydown", key); };
  }, []);

  return (
    <main className={`site-shell ${theme}`}>
      <div className="cursor-aura"/>
      <div className="grain"/>
      <div className="scroll-line" style={{ transform: `scaleX(${scroll})` }}/>
      <header className="topbar">
        <a className="brand" href="#top"><span className="brand-icon">K</span><span>KESTREL<span className="brand-period">.</span></span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#work" onClick={() => setMenuOpen(false)}>WORK <span>↘</span></a>
          <a href="#lab" onClick={() => setMenuOpen(false)}>AI LAB <span>↘</span></a>
          <a href="#about" onClick={() => setMenuOpen(false)}>ABOUT <span>↘</span></a>
        </nav>
        <div className="top-actions">
          <button className="theme-toggle" onClick={() => setTheme(theme === "night" ? "dawn" : "night")} aria-label="Toggle lighting"><Moon size={15}/></button>
          <button className="top-ask" onClick={() => setSearchOpen(true)}><Sparkles size={13}/> ASK KESTREL <ArrowUpRight size={13}/></button>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu"><Menu/></button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot"/> INDEPENDENT AI ENGINEERING — 2026</div>
          <h1>Building<br/><em>intelligence</em><br/>that moves<span className="blue-period">.</span></h1>
          <div className="hero-rule"/>
          <p className="hero-description">I design and engineer AI systems that go beyond the prompt — agents, grounded knowledge, and the infrastructure that makes them dependable.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#work">Explore the work <ArrowDownRight size={16}/></a>
            <button className="button-text" onClick={() => setSearchOpen(true)}>Try AI search <Sparkles size={14}/></button>
          </div>
          <div className="hero-foot"><span>HYDERABAD, INDIA</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
        <div className="hero-world">
          <div className="world-meta"><span>FIG 001 / A LIVING SYSTEM</span><span>INTERACTIVE 3D ENVIRONMENT</span></div>
          <WorldScene theme={theme}/>
          <div className="world-coordinates">17.3850° N<br/>78.4867° E</div>
          <div className="world-caption"><span className="live-dot"/> MOVE YOUR CURSOR TO INTERACT <span className="caption-divider"/> DRAG TO EXPLORE</div>
        </div>
        <div className="hero-index">01 — 04</div>
      </section>

      <div className="ticker"><div className="ticker-track">{["LLM SYSTEMS","AGENTIC SYSTEMS","CONTEXT ENGINEERING","EVALUATION ENGINEERING","AI SECURITY","RAG SYSTEMS","LLM SYSTEMS","AGENTIC SYSTEMS"].map((x,i)=><span key={i}>{x}<b>✳</b></span>)}</div></div>

      <section className="work-section section-pad" id="work">
        <div className="section-heading"><div><div className="eyebrow">02 / SELECTED WORK</div><h2>Proof over <em>promises.</em></h2></div><p>Real systems. Honest status.<br/>Engineering decisions with receipts.</p></div>
        <div className="project-grid">{projects.map((p,i)=><motion.article className={`project-card ${p.color}`} key={p.name} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: i*.1, duration: .6 }} whileHover={{ y: -7, rotateX: 1.2 }}>
          <div className="project-top"><span>{p.number} / PROJECT</span><span className="project-status"><i/> {p.status}</span></div>
          <div className={`project-orb orb-${p.color}`}><div className="orb-core"/><div className="orb-ring ring-a"/><div className="orb-ring ring-b"/></div>
          <div className="project-content"><div className="eyebrow">{p.type}</div><h3>{p.name}</h3><p>{p.description}</p><div className="tag-list">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div>
          <div className="project-bottom"><span><i/> {p.metric}</span><a href="#lab" aria-label={`Explore ${p.name}`}><ArrowUpRight size={17}/></a></div>
        </motion.article>)}</div>
      </section>

      <section className="lab-section section-pad" id="lab">
        <div className="lab-frame">
          <div className="lab-grid-bg"/>
          <div className="lab-left"><div className="eyebrow"><span className="live-dot"/> 03 / INTERACTIVE INTELLIGENCE</div><h2>Don't just read<br/>about the work.<br/><em>Ask it.</em></h2><p>Meet the Kestrel AI Search — an engineering assistant that helps visitors explore projects, architecture, implementation details and technical decisions in natural language.</p>
            <button className="button-primary lab-launch" onClick={() => setSearchOpen(true)}><Sparkles size={16}/> Launch AI search <ArrowUpRight size={16}/></button>
            <div className="lab-shortcut"><Command size={12}/> + K <span>OPEN ANYWHERE</span></div>
          </div>
          <div className="lab-right">
            <div className="terminal-window">
              <div className="terminal-head"><span><i/> KESTREL / KNOWLEDGE INTERFACE</span><span>SESSION 001</span></div>
              <div className="terminal-body">
                <div className="terminal-line dim">visitor@kestrel:~$ initiate_search --mode=semantic</div>
                <div className="terminal-line"><span className="terminal-prompt">›</span> Ask about the engineering behind the systems.</div>
                <div className="terminal-suggestions">{suggestions.slice(0,3).map((s,i)=><button key={s} onClick={() => { setSearchOpen(true); }}><span>0{i+1}</span>{s}<ArrowUpRight size={13}/></button>)}</div>
                <button className="terminal-input" onClick={() => setSearchOpen(true)}><span>Type a question to begin…</span><span className="terminal-enter"><Search size={14}/> OPEN SEARCH</span></button>
              </div>
              <div className="terminal-foot"><span><span className="live-dot"/> SEARCH INTERFACE READY</span><span>GROUNDED KNOWLEDGE / NATURAL LANGUAGE</span></div>
            </div>
            <div className="lab-stats"><div><Activity/><strong>01</strong><span>AI SEARCH INTERFACE</span></div><div><Layers3/><strong>RAG</strong><span>KNOWLEDGE RETRIEVAL</span></div><div><ShieldCheck/><strong>01</strong><span>GROUNDED ANSWERS</span></div></div>
          </div>
        </div>
      </section>

      <section className="about-section section-pad" id="about">
        <div className="eyebrow">04 / ENGINEERING PROFILE</div>
        <div className="about-layout"><h2>Systems thinker.<br/><em>AI engineer.</em></h2><div className="about-copy"><p>Focused on building dependable AI systems: from retrieval and agent orchestration to evaluation, observability and governance.</p><div className="skill-cloud">{["Agentic AI","LLM Engineering","RAG","LangGraph","Evaluation Engineering","FastAPI","AI Security","LLMOps","Data Engineering"].map(s=><span key={s}>{s}</span>)}</div><div className="about-links"><a href="https://github.com/SaiDevaHarshaR" target="_blank" rel="noreferrer"><Github size={15}/> GITHUB <ArrowUpRight size={13}/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={15}/> LINKEDIN <ArrowUpRight size={13}/></a></div></div></div>
      </section>

      <footer className="footer"><a className="brand" href="#top"><span className="brand-icon">K</span><span>KESTREL<span className="brand-period">.</span></span></a><span>BUILT WITH CURIOSITY & ENGINEERING DISCIPLINE.</span><button onClick={() => setSearchOpen(true)}><Sparkles size={14}/> ASK KESTREL <ArrowUpRight size={13}/></button></footer>

      <button className="floating-ask" onClick={() => setSearchOpen(true)}><span className="floating-pulse"/><Sparkles size={17}/><span>Ask Kestrel</span><kbd>⌘ K</kbd></button>
      <SearchExperience open={searchOpen} onClose={() => setSearchOpen(false)}/>
    </main>
  );
}
