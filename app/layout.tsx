import type { Metadata } from "next";
import "./globals.css";

const title = "AI Twitter Automation Workflow Builder";
const description =
  "Generate a robust n8n workflow that blends AI-generated tweets, optional images, engagement automations, and business outreach in one customizable package.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://agentic-da879a3f.vercel.app",
    siteName: title,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-brand-dark text-white">
        <div className="relative isolate flex min-h-screen flex-col">
          <main className="flex-1">{children}</main>
          <footer className="border-t border-white/10 bg-black/30 py-8 text-center text-sm text-white/70">
            Built with ❤️ to jump-start your AI-powered Twitter automation in n8n.
          </footer>
        </div>
      </body>
    </html>
  );
}
