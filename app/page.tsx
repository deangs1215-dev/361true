"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Boxes,
  Check,
  ChevronLeft,
  ChevronRight,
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
function Enquiry({ wanted }: { wanted: number[] }) {
  const [submission, setSubmission] = useState<"idle" | "sending" | "sent" | "error">("idle");
  return (
    <form
      className="enquiry"
      method="post"
      action="/contact.php"
      onSubmit={async (event) => {
        event.preventDefault();
        if (submission === "sending") return;
        const form = event.currentTarget;
        const fields = Object.fromEntries(new FormData(form));
        setSubmission("sending");
        try {
          const response = await fetch(form.action, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...fields,
              "Selected modules": wanted.map((i) => modules[i].name).join(", "),
            }),
          });
          if (!response.ok || (await response.json()).sent !== true) {
            throw new Error("Enquiry was not accepted.");
          }
          form.reset();
          setSubmission("sent");
        } catch {
          setSubmission("error");
        }
      }}
    >
      <h3>Send an enquiry</h3>
      <p className="formIntro">Tell us what your team needs and how we can reach you.</p>
      <fieldset disabled={submission === "sending"}>
        {[
          ["Name", "text"],
          ["Company", "text"],
          ["Email", "email"],
          ["Telephone", "tel"],
        ].map(([s, t]) => (
          <label key={s}>
            {s}
            <input
              name={s}
              type={t}
              required={t !== "tel"}
              maxLength={s === "Email" ? 254 : 120}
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
          <select name="Primary solution" defaultValue="">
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
          <select name="Preferred contact">
            <option>Email</option>
            <option>Telephone</option>
          </select>
        </label>
      </fieldset>
      <label>
        Business requirements
        <textarea name="Business requirements" rows={4} required maxLength={3000} disabled={submission === "sending"} placeholder="What would you like to simplify? Tell us about your team, current tools and priorities." />
      </label>
      <label hidden aria-hidden="true">
        Leave this field blank
        <input name="Website" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="briefModules">
        <span>Modules from your workspace</span>
        <p>{wanted.map((i) => modules[i].name).join(" · ") || "No modules selected yet."}</p>
        <a href="#workspace">Edit selection</a>
      </div>
      <button className="btn primary" type="submit" disabled={submission === "sending"}>
        {submission === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      <p role="status" className="enquiryStatus" data-state={submission}>
        {submission === "sent" && "Thanks. Your enquiry was sent."}
        {submission === "error" && (
          <>We couldn’t send your enquiry. Try again or email <a href="mailto:dean@361true.co.za">dean@361true.co.za</a>.</>
        )}
      </p>
    </form>
  );
}
export default function Home() {
  const [demoPaused, setDemoPaused] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [index, setIndex] = useState(0),
    [menu, setMenu] = useState(false),
    [wanted, setWanted] = useState<number[]>([0]),
    [step, setStep] = useState(0),
    [stage, setStage] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null),
    hero = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (!menu) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [menu]);
  const openDemo = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
    setDemoOpen(true);
  };
  const browseDemo = (direction: number) => {
    setDemoPaused(true);
    setIndex((current) => (current + direction + modules.length) % modules.length);
  };
  useEffect(() => {
    if (demoPaused || demoOpen || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setIndex((current) => (current + 1) % modules.length);
      }
    }, 6000);
    return () => window.clearInterval(timer);
  }, [demoPaused, demoOpen, reducedMotion]);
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
          <nav id="main-navigation" className={menu ? "open" : ""} aria-label="Main navigation">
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
          <a className="contactLink" href="#contact" onClick={() => setMenu(false)}>
            Let’s talk <ArrowUpRight size={16} />
          </a>
          <button
            className="hamb"
            ref={menuButton}
            aria-controls="main-navigation"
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
              <span className="demoName">
                <i /> {modules[index].name}
              </span>
              <b aria-hidden="true">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(modules.length).padStart(2, "0")}
              </b>
              <button type="button" aria-label="Previous demo" onClick={() => browseDemo(-1)}>
                <ChevronLeft />
              </button>
              <button type="button" aria-label="Next demo" onClick={() => browseDemo(1)}>
                <ChevronRight />
              </button>
              <button
                aria-label={
                  demoPaused || reducedMotion ? "Play demo slideshow" : "Pause demo slideshow"
                }
                title={
                  demoPaused || reducedMotion ? "Play demo slideshow" : "Pause demo slideshow"
                }
                onClick={() => {
                  setDemoPaused(!(demoPaused || reducedMotion));
                  setReducedMotion(false);
                }}
              >
                {demoPaused || reducedMotion ? <Play /> : <Pause />}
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
      <section id="workspace" className="section band">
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
              <small>YOUR MODULES · {wanted.length} SELECTED</small>
              {wanted.length > 0 ? (
                <ul className="selectedModules">
                  {wanted.map((i) => {
                    const { icon: Icon, name } = modules[i];
                    return (
                      <li key={name}>
                        <Icon size={16} aria-hidden="true" />
                        {name}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p>Choose a requirement to add a module.</p>
              )}
              <a className="btn secondary builderCta" href="#contact">Enquire about this workspace</a>
            </div>
          </div>
        </div>
      </section>
      <section id="approach" className="section shell reveal">
        <div className="editorialGrid">
          <div className="editorialCopy">
            <div className="eyebrow">
              <i /> OUR APPROACH
            </div>
            <h2>
              Built around the
              <br />
              <span>way you work.</span>
            </h2>
            <div className="stages" role="group" aria-label="Project stages">
              {stages.map(([name], i) => (
                <button key={name} aria-pressed={stage === i} onClick={() => setStage(i)}>
                  {name}
                </button>
              ))}
            </div>
            <div className="stageDetail" aria-live="polite">
              <p key={stage}>{stages[stage][1]}</p>
            </div>
          </div>
          <figure className="sectionMedia">
            <img
              src="/approach-team.webp"
              alt="Colleagues working through a process together in an office"
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </section>
      <section className="band section operations">
        <div className="shell editorialGrid reveal">
          <figure className="sectionMedia operationsMedia">
            <img
              src="/field-service.webp"
              alt="Field technician using a tablet beside commercial equipment"
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div className="editorialCopy">
            <div className="eyebrow">
              <i /> CONNECTED OPERATIONS
            </div>
            <h2>
              From order
              <br />
              <span>to outcome.</span>
            </h2>
            <p>Follow one illustrative order across the ecosystem.</p>
            <div className="flowline" role="group" aria-label="Order journey steps">
              {journey.map(([name], i) => (
                <button
                  aria-pressed={i === step}
                  key={name}
                  onClick={() => setStep(i)}
                >
                  {name}
                </button>
              ))}
            </div>
            <div className="journeyDetail" aria-live="polite">
              <p key={step}>{journey[step][1]}</p>
            </div>
            <button
              className="textlink"
              onClick={() => setStep((current) => (current + 1) % journey.length)}
            >
              {step === journey.length - 1 ? "Replay journey" : "Next step"}{" "}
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
              Start with the work you want to improve. Put your priorities and
              selected applications into an enquiry for our team.
            </p>
            <div className="closingCube">
              <Cube />
            </div>
          </div>
          <Enquiry wanted={wanted} />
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
