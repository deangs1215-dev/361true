import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "361TRUE — Business Software Ecosystem",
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
