"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Boxes,
  Check,
  Pause,
  Play,
  ZoomIn,
  Layers3,
  Menu,
  X,
} from "lucide-react";
import { Cube } from "../components/Cube";
import { modules } from "../components/Modules";
import { Dashboard } from "../components/Dashboard";

const stages = [
  ["Discover", "Map the people, processes and requirements behind the work."],
  ["Design", "Translate the requirements into a connected workspace."],
  ["Develop", "Configure core modules and build extensions where needed."],
  [
    "Deploy",
    "Test the workflow with your team and introduce it into operations.",
  ],
  ["Evolve", "Expand the workspace as your business changes."],
];
const journey = [
  ["Order placed", "A customer confirms a new equipment order."],
  [
    "Sales recorded",
    "The sales team captures the order and its installation requirements.",
  ],
  [
    "Request created",
    "Service receives an installation request linked to the order.",
  ],
  [
    "Visit assigned",
    "A field technician receives the site details and scheduled visit.",
  ],
  [
    "Report updated",
    "The completed installation appears in operational reporting.",
  ],
];
function Brand() {
  return (
    <a className="brand" href="#top" aria-label="361TRUE home">
      <img src="/approved-logo.png" width="2172" height="724" alt="361TRUE" />
    </a>
  );
}
function Enquiry() {
  return (
    <form className="enquiry" onSubmit={(e) => e.preventDefault()}>
      <div>
        {[
          ["Name", "text"],
          ["Company", "text"],
          ["Email", "email"],
          ["Telephone", "tel"],
        ].map(([s, t]) => (
          <label key={s}>
            {s}
            <input
              type={t}
              required={t !== "tel"}
              autoComplete={
                {
                  text: s === "Name" ? "name" : "organization",
                  email: "email",
                  tel: "tel",
                }[t]
              }
            />
          </label>
        ))}
        <label>
          Solution
          <select defaultValue="">
            <option value="" disabled>
              Select a module
            </option>
            {modules.map((m) => (
              <option key={m.name}>{m.name}</option>
            ))}
          </select>
        </label>
        <label>
          Preferred contact
          <select>
            <option>Email</option>
            <option>Telephone</option>
          </select>
        </label>
      </div>
      <label>
        Business requirements
        <textarea rows={3} />
      </label>
      <button className="btn" disabled>
        Enquiry delivery pending
      </button>
      <small>
        Preview form. Details stay in this browser and are never sent.
      </small>
    </form>
  );
}
export default function Home() {
  const [demoPaused, setDemoPaused] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [index, setIndex] = useState(0),
    [menu, setMenu] = useState(false),
    [wanted, setWanted] = useState<number[]>([0]),
    [step, setStep] = useState(0),
    [stage, setStage] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null),
    hero = useRef<HTMLElement>(null);
  const openDemo = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
    setDemoOpen(true);
  };
  useEffect(() => {
    if (demoPaused || demoOpen) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setIndex((current) => (current + 1) % modules.length);
      }
    }, 3000);
    return () => window.clearInterval(timer);
  }, [demoPaused, demoOpen]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) =>
          e.target.classList.toggle("seen", e.isIntersecting),
        ),
      { threshold: 0.04 },
    );
    document
      .querySelectorAll(".reveal,.hero")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <main id="top">
      <a className="skip" href="#ecosystem">
        Skip to ecosystem
      </a>
      <header>
        <div className="shell nav">
          <Brand />
          <nav className={menu ? "open" : ""} aria-label="Main navigation">
            {[
              ["Ecosystem", "ecosystem"],
              ["Applications", "applications"],
              ["Approach", "approach"],
              ["About", "about"],
            ].map(([s, id]) => (
              <a key={id} href={"#" + id} onClick={() => setMenu(false)}>
                {s}
              </a>
            ))}
          </nav>
          <a className="contactLink" href="#contact">
            Let’s talk <ArrowUpRight size={16} />
          </a>
          <button
            className="hamb"
            onClick={() => setMenu(!menu)}
            aria-label="Toggle navigation"
            aria-expanded={menu}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <section
        className="hero"
        ref={hero}
        onPointerMove={(e) => {
          if (e.pointerType === "mouse") {
            hero.current?.style.setProperty(
              "--tilt",
              (e.clientX / window.innerWidth - 0.5) * 5 + "deg",
            );
          }
        }}
      >
        <div className="shell herogrid">
          <div className="herocopy">
            <div className="eyebrow">
              <i /> MODULAR BUSINESS SOFTWARE
            </div>
            <h1>
              Your business.
              <br />
              Your requirements.
              <br />
              <span>Our ecosystem.</span>
            </h1>
            <p>
              One connected software ecosystem. Tailored to your requirements.
              Built to evolve with your business.
            </p>
            <div className="buttons">
              <a className="btn primary" href="#ecosystem">
                Explore our ecosystem <ArrowRight size={16} />
              </a>
              <a className="btn secondary" href="#contact">
                Let’s build together <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <div className="scene">
            <svg
              className="heroArtwork"
              viewBox="40 75 945 830"
              aria-label="361TRUE laptop and connected business applications"
            >
              <defs>
                <clipPath id="notification-panel-area">
                  <rect x="140" y="550" width="318" height="155" />
                </clipPath>
              </defs>
              <image href="/approved-hero.png" width="1024" height="1024" />
              <image
                href="/hero-panel-left.png"
                width="1024"
                height="1024"
                clipPath="url(#notification-panel-area)"
              />
              <foreignObject width="1024" height="1024" className="screenLayer">
                <div className="screenLive">
                  <Dashboard index={index} select={setIndex} />
                </div>
              </foreignObject>
            </svg>
            <div className="scenecube">
              <Cube />
            </div>
            <div className="demoControls">
              <span>
                <i /> DEMO WORKSPACE
              </span>
              <b>
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(modules.length).padStart(2, "0")}
              </b>
              <button
                aria-label={
                  demoPaused ? "Play demo slideshow" : "Pause demo slideshow"
                }
                title={
                  demoPaused ? "Play demo slideshow" : "Pause demo slideshow"
                }
                onClick={() => setDemoPaused((paused) => !paused)}
              >
                {demoPaused ? <Play /> : <Pause />}
              </button>
              <button
                aria-label="View larger demo"
                title="View larger demo"
                onClick={() => openDemo(index)}
              >
                <ZoomIn />
              </button>
            </div>
          </div>
        </div>
        <div className="shell herobottom">
          <a href="#ecosystem">
            <ArrowDown size={14} /> Scroll to explore
          </a>
          <span>
            361TRUE <b>/</b> PLATFORM OVERVIEW
          </span>
        </div>
      </section>
      <section id="ecosystem" className="section shell reveal">
        <div className="eyebrow">
          <i /> THE ECOSYSTEM
        </div>
        <div className="intro">
          <h2>
            One ecosystem.
            <br />
            <span>Endless possibilities.</span>
          </h2>
          <p>
            Start with the applications you need today. Each module shares a
            platform, so you can add capabilities as your business evolves.
          </p>
        </div>
        <div id="applications" className="appList">
          <h3>Your business. Connected.</h3>
          <div className="cards">
            {modules.map(({ icon: Icon, name, desc }, i) => (
              <button
                key={name}
                className="appCard"
                onClick={() => openDemo(i)}
              >
                <span className="cardhead">
                  <Icon />
                  <ArrowUpRight size={17} />
                </span>
                <strong>{name}</strong>
                <p>{desc}</p>
                <small>
                  Explore demo <ArrowRight size={13} />
                </small>
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="section band">
        <div className="shell split reveal">
          <div>
            <div className="eyebrow">
              <i /> WORKSPACE BUILDER
            </div>
            <h2>
              Software that
              <br />
              <span>adapts to you.</span>
            </h2>
            <p>
              Select the work your team needs to do. See how those requirements
              shape a modular workspace.
            </p>
          </div>
          <div className="builder">
            <h3>Your requirements</h3>
            <div className="chips">
              {modules.map((m, i) => (
                <button
                  key={m.name}
                  aria-pressed={wanted.includes(i)}
                  onClick={() =>
                    setWanted(
                      wanted.includes(i)
                        ? wanted.filter((n) => n !== i)
                        : [...wanted, i],
                    )
                  }
                >
                  {wanted.includes(i) ? "✓" : "+"} {m.task}
                </button>
              ))}
            </div>
            <div className="result" aria-live="polite">
              <small>SIMULATED WORKSPACE</small>
              <p>
                {wanted.map((i) => modules[i].name).join(" + ") ||
                  "Choose a requirement to add a module."}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="approach" className="section shell reveal">
        <div className="eyebrow">
          <i /> OUR APPROACH
        </div>
        <h2>
          Built around the
          <br />
          <span>way you work.</span>
        </h2>
        <div className="stages">
          {stages.map(([s], i) => (
            <button
              key={s}
              aria-pressed={stage === i}
              onClick={() => setStage(i)}
            >
              <small>0{i + 1}</small>
              {s}
            </button>
          ))}
        </div>
        <p aria-live="polite">{stages[stage][1]}</p>
      </section>
      <section className="band section">
        <div className="shell split reveal">
          <div>
            <div className="eyebrow">
              <i /> CONNECTED OPERATIONS
            </div>
            <h2>
              From order
              <br />
              <span>to outcome.</span>
            </h2>
            <p>Follow one illustrative order across the ecosystem.</p>
          </div>
          <div className="builder flowbox">
            <div className="flowline">
              {journey.map(([name], i) => (
                <button
                  aria-label={name}
                  aria-pressed={i === step}
                  key={name}
                  onClick={() => setStep(i)}
                >
                  0{i + 1}
                </button>
              ))}
            </div>
            <h3>{journey[step][0]}</h3>
            <p aria-live="polite">{journey[step][1]}</p>
            <button
              className="textlink"
              onClick={() => setStep((step + 1) % 5)}
            >
              {step === 4 ? "Replay journey" : "Next step"}{" "}
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>
      <section id="about" className="section shell reveal">
        <div className="eyebrow">
          <i /> ABOUT 361TRUE
        </div>
        <div className="intro">
          <h2>
            Designed for business.
            <br />
            <span>Built for growth.</span>
          </h2>
          <p>
            We don’t just build software. We build what your business needs. Our
            aim is to bring tailored applications together through a modular
            SaaS subscription.
          </p>
        </div>
        <div className="principles">
          {[
            [
              "Access",
              "Centralised identity, role-based access and separate customer data.",
            ],
            [
              "Integration",
              "Shared workflows and connections to existing business systems.",
            ],
            [
              "Scale",
              "Modular hosting, monitoring and ongoing platform development.",
            ],
          ].map(([s, d]) => (
            <div key={s}>
              <small>PLATFORM DESIGN PRINCIPLE</small>
              <h3>{s}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="contact" className="band section">
        <div className="shell split reveal">
          <div>
            <div className="eyebrow">
              <i /> LET’S BUILD TOGETHER
            </div>
            <h2>
              Your next solution
              <br />
              <span>starts here.</span>
            </h2>
            <p>
              Tell us what your business needs. Let’s explore how the 361TRUE
              ecosystem can work for you.
            </p>
            <div className="closingCube">
              <Cube />
            </div>
          </div>
          <Enquiry />
        </div>
      </section>
      <footer className="shell">
        <Brand />
        <span>Modular business software</span>
        <a href="#top">Back to top ↑</a>
      </footer>
      <dialog
        ref={dialog}
        onClose={() => setDemoOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        aria-label="Interactive application demo"
      >
        <div className="modalTop">
          <span>Illustrative workspace · Sample data</span>
          <button
            aria-label="Close demo"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
        </div>
        <div className="modalTabs">
          {modules.map((m, i) => (
            <button
              key={m.name}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {m.name}
            </button>
          ))}
        </div>
        <Dashboard index={index} select={setIndex} />
      </dialog>
    </main>
  );
}
