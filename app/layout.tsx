import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "@fontsource/windsong/latin-400.css";
import "./globals.css";

// Apply the saved preference before the browser paints the page.
const initialTheme = `(() => {
  let theme;
  try { theme = localStorage.getItem("portfolio-theme"); } catch {}
  document.documentElement.dataset.theme = theme === "light" || theme === "dark"
    ? theme : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
})();`;

export const metadata: Metadata = {
  title: "Anwesha Baidya · AI/ML Engineering",
  description: "Anwesha Baidya’s projects in conversational AI, LLM security and smart contracts. Computer science student in Kolkata.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: initialTheme }} /></head>
      <body className="font-sans text-gray-900">{children}</body>
    </html>
  );
}
