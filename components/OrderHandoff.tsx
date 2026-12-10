"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, CalendarCheck, ChartNoAxesCombined, ClipboardCheck, Headset, ShoppingBag } from "lucide-react";

const route = [
  { event: "Order placed", app: "Customer order", status: "Confirmed", icon: ShoppingBag, detail: "A customer confirms an order for a new piece of equipment." },
  { event: "Sales recorded", app: "Sales & CRM", status: "Logged", icon: ClipboardCheck, detail: "Sales records the order and captures the installation requirements." },
  { event: "Request created", app: "Service Desk", status: "Ready for scheduling", icon: Headset, detail: "Service receives an installation request with a link back to the order." },
  { event: "Visit assigned", app: "Field Service", status: "Technician assigned", icon: CalendarCheck, detail: "The technician receives the scheduled visit and the site details." },
  { event: "Report updated", app: "Analytics & Reporting", status: "Installation complete", icon: ChartNoAxesCombined, detail: "The completed installation appears in the operations report under the same order." },
] as const;

export function OrderHandoff() {
  const track = useRef<HTMLElement>(null);
  const manual = useRef(false);
  const [step, setStep] = useState(0);
  const active = route[step];
  const ActiveIcon = active.icon;

  useEffect(() => {
    const section = track.current;
    if (!section) return;
    const motion = matchMedia("(min-width: 900px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)");
    const update = () => {
      if (!motion.matches || !document.documentElement.classList.contains("sc-ready")) return;
      const bounds = section.getBoundingClientRect();
      if (bounds.top >= window.innerHeight || bounds.bottom <= 0) {
        manual.current = false;
        return;
      }
      if (manual.current) return;
      const progress = Number(section.style.getPropertyValue("--sc-p"));
      const viewport = window.innerHeight;
      const start = (viewport - 96) / (bounds.height + viewport);
      const end = (viewport + viewport * 0.47) / (bounds.height + viewport);
      const phase = Math.max(0, Math.min(1, (progress - start) / (end - start)));
      const next = Math.min(route.length - 1, Math.floor(phase * route.length));
      setStep((current) => current === next ? current : next);
    };
    const observer = new MutationObserver(update);
    observer.observe(section, { attributeFilter: ["style"] });
    motion.addEventListener("change", update);
    update();
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
    };
  }, []);

  const choose = (index: number) => {
    manual.current = true;
    setStep(index);
  };

  return (
    <section id="order-journey" className="band orderTrack" ref={track} data-sc-act="flow">
      <div className="shell orderStage">
        <div className="editorialGrid">
          <figure className="sectionMedia operationsMedia orderPhoto">
            <img src="/field-service.webp" alt="Field technician using a tablet beside commercial equipment" width={1200} height={800} loading="lazy" decoding="async" />
            <figcaption>
              <span>Sample order</span>
              <strong>DEMO-1048</strong>
            </figcaption>
          </figure>
          <div className="editorialCopy">
            <h2>From order<br /><span>to outcome.</span></h2>
            <p>Follow one equipment order as it moves between applications.</p>
            <div className="orderRecord" key={active.event}>
              <span className="orderRecordIcon"><ActiveIcon size={24} aria-hidden="true" /></span>
              <div>
                <p className="orderApp">{active.app}</p>
                <strong>{active.status}</strong>
                <p>{active.detail}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="orderRoute" role="group" aria-label="Order journey steps" style={{ "--route-progress": step / (route.length - 1) } as CSSProperties}>
          <div className="orderRail" aria-hidden="true"><i /><span>DEMO-1048</span></div>
          {route.map(({ event, icon: Icon }, index) => (
            <button
              key={event}
              type="button"
              aria-pressed={step === index}
              data-reached={index <= step}
              onClick={() => choose(index)}
            >
              <span className="orderNode"><Icon size={18} aria-hidden="true" /></span>
              <span>{event}</span>
            </button>
          ))}
        </div>
        <button className="textlink orderNext" type="button" onClick={() => choose((step + 1) % route.length)}>
          {step === route.length - 1 ? "Replay journey" : "Next step"} <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
