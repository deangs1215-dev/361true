import type { Metadata } from "next";
import "../scrollcraft/builds/361true/engine/scrollcraft.css";
import "./globals.css";
export const metadata: Metadata = {
  title: "361TRUE | Business Software Ecosystem",
  icons: { icon: "/approved-logo.png" },
  description:
    "Explore a modular business software ecosystem shaped around your sales, service and operational requirements.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <body>{children}</body>
    </html>
  );
}
