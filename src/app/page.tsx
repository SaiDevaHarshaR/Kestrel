
"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import {
  ArrowDownRight, ArrowUpRight, ArrowRight, Sparkles,
  Github, Linkedin, Menu, X, Command, Activity
} from "lucide-react";
import AiLab from "@/components/AiLab";
import { motion, AnimatePresence } from "framer-motion";

const WorldScene = dynamic(() => import("@/components/WorldScene"), {
  ssr: false,
});

const projects = [
  {
    id: "01",
    name: "Sahasra AI",
    category: "HEALTHCARE INTELLIGENCE",
    description: "Natural language meets enterprise healthcare data. A deployed AI assistant built for real operational workflows.",
    stack: "FASTAPI / LLM / SQL / AGENTIC AI",
    status: "DEPLOYED",
    color: "sahasra",
    symbol: "✳",
  },
  {
    id: "02",
    name: "Kestrel",
    category: "AGENTIC AI SYSTEMS",
    description: "An engineering digital twin. Retrieval, orchestration, evaluation and observable AI systems.",
    stack: "LANGGRAPH / RAG / EVALUATION",
    status: "BUILDING",
    color: "kestrel",
    symbol: "◈",
  },
  {
    id: "03",
    name: "GovLake AI",
    category: "AI GOVERNANCE",
    description: "An autonomous workspace for inspecting AI assets, algorithmic risk and governance policies.",
    stack: "FASTAPI / AI AUDIT / GOVERNANCE",
    status: "RESEARCH",
    color: "govlake",
    symbol: "⌘",
  },
];

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [time, setTime] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => {
      setTime(new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date()));
      setScrolled(window.scrollY > 30);
    };
    update();
    window.addEventListener("scroll", update);
    const interval = setInterval(update, 30000);
    return () => {
      window.removeEventListener("scroll", update);
      clearInterval(interval);
    };
  }, []);

  return (
    <main className="kestrel-site">
      <div className="site-noise" />

      <nav className={`nav-main ${scrolled ? "nav-scrolled" : ""}`}>
        <a href="#top" className="nav-logo">
          <span className="logo-symbol">K</span>
          <span>KESTREL<span className="accent-dot">.</span></span>
        </a>

        <div className="nav-links">
          <a href="#work">SELECTED WORK <span>01</span></a>
          <a href="#lab">AI LAB <span>02</span></a>
          <a href="#about">ABOUT <span>03</span></a>
        </div>

        <div className="nav-right">
          <span className="nav-time">{time} IST</span>
          <a className="nav-contact" href="mailto:hello@kestrel.dev">
            LET&apos;S TALK <ArrowUpRight size={14}/>
          </a>
          <button className="mobile-menu" onClick={() => setMenu(!menu)}>
            {menu ? <X/> : <Menu/>}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menu && (
          <motion.div className="mobile-nav"
            initial={{opacity:0,y:-10}}
            animate={{opacity:1,y:0}}
            exit={{opacity:0,y:-10}}>
            <a href="#work" onClick={() => setMenu(false)}>Selected work ↗</a>
            <a href="#lab" onClick={() => setMenu(false)}>AI Lab ↗</a>
            <a href="#about" onClick={() => setMenu(false)}>About ↗</a>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="hero-new" id="top">
        <div className="hero-grid-bg"/>
        <div className="hero-topline">
          <span><i className="status-pulse"/> INDEPENDENT AI ENGINEERING PRACTICE</span>
          <span>17° 23&apos; N / 78° 29&apos; E</span>
        </div>

        <div className="hero-content">
          <motion.div className="hero-copy"
            initial={{opacity:0,y:35}}
            animate={{opacity:1,y:0}}
            transition={{duration:.8,ease:[.16,1,.3,1]}}>
            <div className="hero-eyebrow">HELLO, WORLD. I BUILD INTELLIGENCE.</div>
            <h1>
              Engineering<br/>
              <span className="hero-outline">the</span>{" "}
              <span className="hero-gradient">unknown.</span>
            </h1>
            <p className="hero-description">
              Applied AI engineer exploring the intersection of
              <strong> agentic systems, LLM engineering</strong> and
              intelligent infrastructure.
            </p>
            <div className="hero-actions">
              <a href="#work" className="action-primary">
                EXPLORE THE WORK <ArrowDownRight size={17}/>
              </a>
              <a href="#about" className="action-secondary">
                THE ENGINEER <ArrowUpRight size={16}/>
              </a>
            </div>
          </motion.div>

          <motion.div className="hero-planet"
            initial={{opacity:0,scale:.75}}
            animate={{opacity:1,scale:1}}
            transition={{duration:1.3,ease:[.16,1,.3,1]}}>
            <div className="planet-orbit-label label-top">KESTREL / SYSTEM 001</div>
            <WorldScene/>
            <div className="planet-coordinate">LIVE ENVIRONMENT / INTERACTIVE</div>
          </motion.div>
        </div>

        <div className="hero-bottomline">
          <span>THINK DEEPLY. BUILD PRECISELY.</span>
          <span>SCROLL TO EXPLORE <ArrowDownRight size={13}/></span>
          <span>EST. 2026 — HYDERABAD, INDIA</span>
        </div>
      </section>

      <section className="manifesto">
        <div className="section-index">[ 001 — THE APPROACH ]</div>
        <div className="manifesto-content">
          <p>
            Not another wrapper around an API.
            <span> I build systems that retrieve, reason, act,</span>
            <em> evaluate and improve.</em>
          </p>
          <div className="manifesto-foot">
            <span>ENGINEERING OVER HYPE</span>
            <span>RELIABILITY OVER DEMOS</span>
            <span>EVIDENCE OVER CLAIMS</span>
          </div>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading">
          <div>
            <div className="section-index">[ 002 — SELECTED WORK ]</div>
            <h2>Built in the<br/><em>real world.</em></h2>
          </div>
          <p>Three different problems.<br/>One engineering mindset.</p>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className={`project-card ${project.color}`}
              initial={{opacity:0,y:45}}
              whileInView={{opacity:1,y:0}}
              viewport={{once:true,amount:.2}}
              transition={{duration:.65,delay:index*.12}}>
              <div className="project-card-top">
                <span>{project.id} / {project.category}</span>
                <span className="project-status"><i/> {project.status}</span>
              </div>
              <div className="project-art">
                <div className="art-grid"/>
                <div className="art-orbit"/>
                <div className="art-core">{project.symbol}</div>
                <span className="art-index">{project.id}</span>
                <span className="art-caption">SYSTEM / {project.id}</span>
              </div>
              <div className="project-card-bottom">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-card-meta">
                  <span>{project.stack}</span>
                  <ArrowUpRight size={19}/>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="lab-section" id="lab">
        <div className="section-index">[ 003 — EXPERIMENTAL SYSTEMS ]</div>
        <div className="lab-layout">
          <div>
            <div className="lab-tag"><Activity size={14}/> KESTREL INTELLIGENCE</div>
            <h2>Don't just<br/>read the work.<br/><em>Interrogate it.</em></h2>
            <p>
              An evidence-grounded engineering assistant.
              Explore architecture, implementation decisions,
              technical trade-offs and project details.
            </p>
            <a href="mailto:hello@kestrel.dev" className="action-primary">
              EXPLORE THE AI LAB <ArrowUpRight size={16}/>
            </a>
          </div>
          <div className="lab-terminal">
            <div className="terminal-bar">
              <span><i/> <i/> <i/></span>
              <span>KESTREL / INTELLIGENCE INTERFACE</span>
              <span>SYS.001</span>
            </div>
            <div className="terminal-content">
              <span className="terminal-muted">visitor@kestrel:~$</span>
              <p>What makes an AI agent reliable?</p>
              <div className="terminal-response">
                <span>KESTREL RESPONSE / CONCEPT</span>
                <p>Reliability requires bounded execution, verifiable tool permissions, meaningful evaluation and observable state transitions.</p>
              </div>
              <div className="terminal-input">
                <span>visitor@kestrel:~$</span>
                <span className="terminal-cursor"/>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="section-index">[ 004 — THE ENGINEER ]</div>
        <div className="about-layout">
          <h2>Curiosity<br/>is the <em>runtime.</em></h2>
          <div>
            <p>
              Working across applied AI, agentic architectures,
              LLM applications and data systems. Interested in
              making intelligent software more useful, measurable,
              secure and reliable.
            </p>
            <div className="credential-list">
              <span>NVIDIA / AGENTIC AI</span>
              <span>NVIDIA / GENERATIVE AI</span>
              <span>DATABRICKS / DATA ENGINEERING</span>
            </div>
            <a href="mailto:hello@kestrel.dev" className="action-secondary">
              START A CONVERSATION <ArrowUpRight size={16}/>
            </a>
          </div>
        </div>
      </section>

      <footer className="footer-new">
        <a href="#top" className="nav-logo">
          <span className="logo-symbol">K</span> KESTREL.
        </a>
        <span>BUILT WITH CURIOSITY & ENGINEERING DISCIPLINE.</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}