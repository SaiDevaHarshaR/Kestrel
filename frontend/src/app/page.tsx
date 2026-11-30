"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Moon, Sun, Terminal, Sparkles } from "lucide-react";

const WorldScene = dynamic(() => import("@/components/WorldScene"), { ssr: false });

const projects = [
  { n: "01", name: "Sahasra AI", type: "APPLIED AI · HEALTHCARE", desc: "A healthcare intelligence platform connecting discovery experiences with secure, tenant-aware database conversations.", status: "DEPLOYED", tone: "violet" },
  { n: "02", name: "Kestrel", type: "AGENTIC AI · LLM SYSTEMS", desc: "An evidence-grounded AI engineering digital twin: retrieval, orchestration, evaluation and interactive technical exploration.", status: "BUILDING", tone: "blue" },
  { n: "03", name: "GovLake AI", type: "AI GOVERNANCE · LLMOPS", desc: "An autonomous governance and algorithmic audit workspace for examining AI assets, policy risks and model behavior.", status: "BUILDING", tone: "mint" },
];

export default function Home() {
  const [night, setNight] = useState(false);
  const [activeLab, setActiveLab] = useState("RAG");
  const [command, setCommand] = useState("What makes an AI agent reliable?");
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <main className={night ? "site night" : "site"}>
      <div className="grain" />
      <nav className="nav">
        <a className="brand" href="#"><span className="brand-mark">k</span><span>KESTREL<span className="brand-dot">.</span></span></a>
        <div className="nav-links">
          <a href="#work">WORK <span>↘</span></a><a href="#lab">AI LAB <span>↘</span></a><a href="#about">ABOUT <span>↘</span></a>
        </div>
        <div className="nav-right">
          <button className="icon-button" onClick={() => setNight(!night)} aria-label="Toggle lighting">{night ? <Sun size={16}/> : <Moon size={16}/>}</button>
          <a className="contact-link" href="mailto:hello@kestrel.dev">LET&apos;S TALK <ArrowUpRight size={14}/></a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}>
            <span className="live-dot"/> INDEPENDENT AI ENGINEERING <span className="eyebrow-year">— 2026</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .25 }}>
            Building<br/><em>intelligence</em><br/>that <span className="underline-word">moves.</span>
          </motion.h1>
          <motion.p className="hero-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }}>
            I design and engineer AI systems that go beyond the prompt — agents, grounded knowledge, and the infrastructure that makes them dependable.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
            <a href="#work" className="button-primary">Explore the work <ArrowDownRight size={16}/></a>
            <a href="#lab" className="button-quiet">Enter the lab <span>↗</span></a>
          </motion.div>
          <div className="hero-foot"><span>HYDERABAD, INDIA</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
        <div className="world-wrap">
          <div className="world-label label-top"><span>FIG 001</span> / A LIVING SYSTEM</div>
          <WorldScene night={night}/>
          <div className="world-caption"><span className="caption-pulse"/> INTERACTIVE ENVIRONMENT <span className="caption-line"/> DRAG TO ORBIT</div>
          <div className="world-coordinate">17°23&apos; N<br/>78°29&apos; E</div>
        </div>
        <div className="hero-index">01 — 04</div>
      </section>

      <section className="ticker" aria-label="Areas of practice"><div className="ticker-track">{Array.from({length: 2}).map((_,i)=><span key={i}>AGENTIC SYSTEMS <b>✳</b> CONTEXT ENGINEERING <b>✳</b> EVALUATION ENGINEERING <b>✳</b> AI SECURITY <b>✳</b> LLM SYSTEMS <b>✳</b></span>)}</div></section>

      <section id="work" className="work section-pad">
        <div className="section-head"><div><div className="kicker">01 / SELECTED WORK</div><h2>Proof over <i>promises.</i></h2></div><p>Real systems. Honest status.<br/>Engineering decisions with receipts.</p></div>
        <div className="project-list">{projects.map((p)=><article className={`project project-${p.tone}`} key={p.n}>
          <div className="project-number">{p.n}</div><div className="project-art"><div className="art-orbit"/><div className="art-core"/><div className="art-cross"/></div>
          <div className="project-info"><div className="project-type">{p.type}</div><h3>{p.name}</h3><p>{p.desc}</p><div className="project-bottom"><span className="status"><i/> {p.status}</span><span className="project-arrow"><ArrowUpRight size={19}/></span></div></div>
        </article>)}</div>
      </section>

      <section id="lab" className="lab section-pad">
        <div className="section-head"><div><div className="kicker">02 / THE AI LAB</div><h2>Don't just read it.<br/><i>Try the thinking.</i></h2></div><p>Small windows into the systems<br/>being explored and engineered.</p></div>
        <div className="lab-shell">
          <div className="lab-sidebar"><div className="lab-brand"><Terminal size={15}/> KESTREL / PLAYGROUND</div><div className="lab-menu">{["RAG","AGENTS","EVALUATION","CONTEXT"].map(x=><button key={x} className={activeLab===x?"selected":""} onClick={()=>{setActiveLab(x);setShowAnswer(false)}}><span className="menu-dot"/>{x}<span>↗</span></button>)}</div><div className="lab-version">EXPERIMENTAL BUILD<br/>VERSION 0.1.0</div></div>
          <div className="lab-main"><div className="lab-topline"><span><Sparkles size={14}/> {activeLab} EXPLORER</span><span className="lab-live">● LOCAL DEMO</span></div>
            <div className="lab-content"><div className="lab-visual"><div className="lab-ring r1"/><div className="lab-ring r2"/><div className="lab-ring r3"/><div className="lab-center">{activeLab==="RAG"?"R":activeLab==="AGENTS"?"A":activeLab==="EVALUATION"?"E":"C"}</div><span className="lab-node n1"/><span className="lab-node n2"/><span className="lab-node n3"/></div>
              <div className="lab-explain"><div className="kicker">INTERACTIVE CONCEPT</div><h3>{activeLab==="RAG"?"Ground the answer.":activeLab==="AGENTS"?"Give the model a job.":activeLab==="EVALUATION"?"Measure what matters.":"Shape the context."}</h3><p>{activeLab==="RAG"?"Retrieve relevant evidence, pass it into the model and keep the response anchored to its sources.":activeLab==="AGENTS"?"A bounded agent loop combines state, tools, decisions and recovery — with explicit limits.":activeLab==="EVALUATION"?"A system is only as good as its tests. Measure retrieval, faithfulness, safety and task completion.":"Context is a resource. Select, rank and compress information before it reaches the model."}</p>
                <div className="lab-input"><input value={command} onChange={e=>{setCommand(e.target.value);setShowAnswer(false)}} aria-label="Experiment prompt"/><button onClick={()=>setShowAnswer(true)}><ArrowUpRight size={17}/></button></div>
                <AnimatePresence>{showAnswer&&<motion.div className="lab-response" initial={{opacity:0,height:0}} animate={{opacity:1,height:"auto"}} exit={{opacity:0,height:0}}><span>DEMO RESPONSE</span><p>This is a concept preview. In the live Kestrel build, this interaction will invoke the actual {activeLab.toLowerCase()} workflow and show its evidence, decisions and trace.</p></motion.div>}</AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about section-pad"><div className="about-left"><div className="kicker">03 / THE ENGINEER</div><h2>Curious by<br/>default. <i>Precise</i><br/>by design.</h2></div><div className="about-right"><p>Applied AI engineering across agentic workflows, LLM applications, data systems and AI governance. The goal: build systems that are useful, observable, secure and measurable.</p><div className="credential-row"><span>NVIDIA · AGENTIC AI</span><span>NVIDIA · GENERATIVE AI</span><span>DATABRICKS · DATA ENGINEERING</span></div><a className="text-link" href="mailto:hello@kestrel.dev">HAVE A GOOD PROBLEM? LET&apos;S TALK <ArrowUpRight size={15}/></a></div></section>
      <footer className="footer"><a className="brand" href="#"><span className="brand-mark">k</span><span>KESTREL<span className="brand-dot">.</span></span></a><span>BUILT WITH CURIOSITY & A HEALTHY RESPECT FOR EDGE CASES.</span><span>© 2026</span></footer>
    </main>
  );
}
