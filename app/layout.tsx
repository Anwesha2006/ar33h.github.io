import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "@fontsource/windsong/latin-400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anwesha Baidya · AI/ML Engineering",
  description: "Anwesha Baidya’s projects in conversational AI, LLM security and smart contracts. Computer science student in Kolkata.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body className="font-sans text-gray-900">{children}</body>
    </html>
  );
}
