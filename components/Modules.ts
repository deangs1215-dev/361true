import {
  ChartNoAxesCombined,
  Wrench,
  Headset,
  Workflow,
  ChartColumnIncreasing,
  Blocks,
  Wallet,
} from "lucide-react";
export const modules = [
  {
    name: "Sales & CRM",
    icon: ChartNoAxesCombined,
    task: "Manage customers and orders",
    desc: "Follow an opportunity from first conversation to signed order.",
  },
  {
    name: "Field Service",
    icon: Wrench,
    task: "Coordinate technicians",
    desc: "Assign technicians, schedule site visits and track open work orders.",
  },
  {
    name: "Service Desk",
    icon: Headset,
    task: "Resolve service requests",
    desc: "Triage incoming requests and see which tickets need attention first.",
  },
  {
    name: "Workflow Automation",
    icon: Workflow,
    task: "Automate approvals",
    desc: "Route a purchase request through review, approval and fulfilment.",
  },
  {
    name: "Analytics & Reporting",
    icon: ChartColumnIncreasing,
    task: "Monitor performance",
    desc: "Compare operational measures and follow changes across the business.",
  },
  {
    name: "Custom Modules",
    icon: Blocks,
    task: "Configure a workspace",
    desc: "Choose the fields that belong in a workspace for your own process.",
  },
  {
    name: "Accounts & Collections",
    icon: Wallet,
    task: "Monitor accounts and collections",
    desc: "Assist your accounts team with outstanding invoices, collection follow-ups and payment monitoring.",
  },
] as const;
