
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TokenWise | LLM Cost Optimizer",
  description:
    "Analyze your LLM usage and discover opportunities to optimize AI API costs."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
