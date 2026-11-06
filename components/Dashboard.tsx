"use client";
import { useState } from "react";
import {
  LayoutDashboard,
  Bell,
  CircleUserRound,
  ChevronDown,
  ArrowUpRight,
  Check,
  ChevronRight,
} from "lucide-react";
import { modules } from "./Modules";

function Sales() {
  const [quarter, setQuarter] = useState(false);
  return (
    <>
      <div className="kpis">
        {[
          ["Total sales", quarter ? "R 728k" : "R 248k"],
          ["Customers", quarter ? "328" : "128"],
          ["Open requests", quarter ? "26" : "12"],
          ["Orders", quarter ? "184" : "64"],
        ].map(([k, v]) => (
          <div key={k}>
            <small>{k}</small>
            <b>{v}</b>
          </div>
        ))}
      </div>
      <div className="graphTitle">
        <b>Revenue performance</b>
        <button onClick={() => setQuarter(!quarter)}>
          {quarter ? "Quarter" : "Month"} <ChevronDown size={9} />
        </button>
      </div>
      <svg
        className="chart"
        viewBox="0 0 310 77"
        preserveAspectRatio="none"
        role="img"
        aria-label={
          quarter ? "Quarterly revenue trend" : "Monthly revenue trend"
        }
      >
        <defs>
          <linearGradient id={"fill" + Number(quarter)} x2="0" y2="1">
            <stop stopColor="#3088fa" stopOpacity=".37" />
            <stop offset="1" stopColor="#3088fa" stopOpacity=".02" />
          </linearGradient>
        </defs>
        {[15, 35, 55, 75].map((y) => (
          <path
            key={y}
            d={"M0 " + y + "H310"}
            stroke="#dee8f2"
            strokeDasharray="3 3"
          />
        ))}
        <path
          key={String(quarter)}
          className="trend"
          d={
            quarter
              ? "M0 61Q25 44 48 50T94 41T140 36T185 39T230 22T270 21T310 5"
              : "M0 64Q15 52 25 57T54 54T83 50T110 44T141 45T170 37T198 33T231 27T262 22T289 19L310 7"
          }
          fill="none"
          stroke="#177af4"
          strokeWidth="2.5"
        />
        <path
          d={
            quarter
              ? "M0 61Q80 49 160 37T310 5V77H0Z"
              : "M0 64Q15 52 25 57T54 54T83 50T110 44T141 45T170 37T198 33T231 27T262 22T289 19L310 7V77H0Z"
          }
          fill={"url(#fill" + Number(quarter) + ")"}
        />
      </svg>
      <div className="months">
        <span>{quarter ? "JAN" : "WEEK 1"}</span>
        <span>{quarter ? "FEB" : "WEEK 2"}</span>
        <span>{quarter ? "MAR" : "WEEK 4"}</span>
      </div>
      <div className="minirow">
        <b>Recent transaction</b>
        <span>SO-1048 · Atlas Supply</span>
        <em>Paid</em>
      </div>
    </>
  );
}
function Field() {
  const [done, setDone] = useState(false);
  return (
    <>
      <h4>Dispatch schedule</h4>
      {[
        "08:30  ·  Pump inspection",
        "10:15  ·  Site commissioning",
        "13:00  ·  Meter calibration",
      ].map((t, i) => (
        <div className="record" key={t}>
          <i>{["AJ", "LK", "TN"][i]}</i>
          <div>
            <b>{t}</b>
            <small>
              WO-24{16 + i} · Zone {i + 1}
            </small>
          </div>
        </div>
      ))}
      <button className="action" onClick={() => setDone(!done)}>
        {done ? "Visit completed ✓" : "Complete first visit"}
      </button>
    </>
  );
}
function Desk() {
  const [urgent, setUrgent] = useState(false);
  return (
    <>
      <div className="graphTitle">
        <h4>Ticket queue</h4>
        <button onClick={() => setUrgent(!urgent)}>
          {urgent ? "Show all" : "High priority"}
        </button>
      </div>
      {["Access request", "Printer offline", "Sync failure"].map(
        (v, i) =>
          (!urgent || i === 2) && (
            <div key={v} className="record">
              <div>
                <small>INC-00{51 + i}</small>
                <b>{v}</b>
              </div>
              <em>{["Normal", "Low", "High"][i]}</em>
            </div>
          ),
      )}
      <small>SLA target · First response within 4h</small>
    </>
  );
}
function Flow() {
  const [stage, setStage] = useState(1);
  return (
    <>
      <h4>Purchase approval</h4>
      {["Request captured", "Manager review", "Order released"].map((s, i) => (
        <div className="record" key={s}>
          <i>{i < stage ? <Check size={12} /> : i + 1}</i>
          <b>{s}</b>
          <em>{i < stage ? "Done" : i === stage ? "Current" : "Waiting"}</em>
        </div>
      ))}
      <button
        className="action"
        onClick={() => setStage(stage === 3 ? 1 : stage + 1)}
      >
        {stage === 3 ? "Restart example" : "Advance request"}
      </button>
    </>
  );
}
function Analytics() {
  const [period, setPeriod] = useState(false);
  return (
    <>
      <div className="graphTitle">
        <h4>Operational trends</h4>
        <button onClick={() => setPeriod(!period)}>
          {period ? "Previous" : "Current"} quarter
        </button>
      </div>
      {["Order fulfilment", "Visits on time", "SLA attainment"].map((t, i) => {
        const n = (period ? [84, 79, 91] : [93, 88, 96])[i];
        return (
          <div className="barrow" key={t}>
            <b>{t}</b>
            <span>{n}%</span>
            <div>
              <i style={{ width: n + "%" }} />
            </div>
          </div>
        );
      })}
    </>
  );
}
function Custom() {
  const [fields, setFields] = useState(["Asset ID"]);
  return (
    <>
      <h4>Asset register builder</h4>
      <small>Choose fields for your inspection record.</small>
      {["Asset ID", "Inspection date", "Site location", "Supervisor"].map(
        (f) => (
          <label className="record" key={f}>
            <input
              type="checkbox"
              checked={fields.includes(f)}
              onChange={() =>
                setFields(
                  fields.includes(f)
                    ? fields.filter((v) => v !== f)
                    : [...fields, f],
                )
              }
            />
            {f}
          </label>
        ),
      )}
      <em>{fields.length} fields selected</em>
    </>
  );
}
function Accounts() {
  const [overdueOnly, setOverdueOnly] = useState(false);
  const [followUpLogged, setFollowUpLogged] = useState(false);
  const invoices = [
    {
      customer: "Atlas Supply",
      invoice: "INV-1048",
      amount: "R 12,500",
      days: 18,
    },
    {
      customer: "Cedar Services",
      invoice: "INV-1052",
      amount: "R 8,400",
      days: 7,
    },
    {
      customer: "Harbour Works",
      invoice: "INV-1059",
      amount: "R 6,200",
      days: 0,
    },
  ];
  return (
    <>
      <div className="kpis">
        {[
          ["Outstanding", "R 27.1k"],
          ["Overdue", "R 20.9k"],
          ["Accounts", "3"],
          ["Follow-ups", followUpLogged ? "1 logged" : "2 due"],
        ].map(([label, value]) => (
          <div key={label}>
            <small>{label}</small>
            <b>{value}</b>
          </div>
        ))}
      </div>
      <div className="graphTitle">
        <h4>Invoice monitoring</h4>
        <button onClick={() => setOverdueOnly((value) => !value)}>
          {overdueOnly ? "Show all invoices" : "Overdue only"}
        </button>
      </div>
      {invoices
        .filter((invoice) => !overdueOnly || invoice.days > 0)
        .map((invoice) => (
          <div className="record" key={invoice.invoice}>
            <div>
              <b>{invoice.customer}</b>
              <small>
                {invoice.invoice} · {invoice.amount}
              </small>
            </div>
            <em>
              {invoice.days > 0 ? invoice.days + " days overdue" : "Current"}
            </em>
          </div>
        ))}
      <button
        className="action"
        disabled={followUpLogged}
        onClick={() => setFollowUpLogged(true)}
      >
        {followUpLogged ? "Atlas follow-up logged ✓" : "Log Atlas follow-up"}
      </button>
      <small aria-live="polite">
        {followUpLogged
          ? "Sample account updated · Next review in 3 days"
          : "Sample accounts · Collection activity stays in this demo"}
      </small>
    </>
  );
}
const panels = [Sales, Field, Desk, Flow, Analytics, Custom, Accounts];
export function Dashboard({
  index,
  select,
}: {
  index: number;
  select: (n: number) => void;
}) {
  const Panel = panels[index];
  return (
    <div className="dash">
      <div className="dashbar">
        <b>
          <LayoutDashboard size={11} /> 361TRUE <span>Workspace</span>
        </b>
        <span>
          <Bell size={10} />
          <CircleUserRound size={12} />
        </span>
      </div>
      <div className="dashbody">
        <aside>
          {modules.map(({ icon: Icon, name }, i) => (
            <button
              title={name}
              aria-label={"Preview " + name}
              aria-pressed={index === i}
              key={name}
              onClick={() => select(i)}
            >
              <Icon size={11} />
              <span>
                {
                  [
                    "Sales & CRM",
                    "Field service",
                    "Service desk",
                    "Workflows",
                    "Analytics",
                    "Custom",
                    "Accounts",
                  ][i]
                }
              </span>
            </button>
          ))}
        </aside>
        <div className="dashmain" key={index}>
          <small className="crumb">
            Workspace <ChevronRight size={8} /> {modules[index].name}
          </small>
          <h3>{index === 0 ? "Business overview" : modules[index].name}</h3>
          <Panel />
        </div>
      </div>
    </div>
  );
}
