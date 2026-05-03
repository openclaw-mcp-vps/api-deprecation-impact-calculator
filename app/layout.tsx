import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Deprecation Impact Calculator",
  description: "Calculate business impact of API deprecations. Analyze your codebase to estimate effort and cost of upcoming API deprecations."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="72873972-8b89-40e7-8a6a-d36f787c2fa1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
