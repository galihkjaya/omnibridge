import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OmniBridge — WebMCP Client-Side Bridge",
  description:
    "Transform static web pages into client-side WebMCP environments. Sync context across tabs, enforce state machine rules, and gate agent actions behind passkeys.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-neutral-950 font-sans text-white">
        {children}
      </body>
    </html>
  );
}
