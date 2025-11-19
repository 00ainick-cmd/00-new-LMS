import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jeopardy Assessment System",
  description: "Test your knowledge with this Jeopardy-style assessment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-slate-900 to-blue-900">
        {children}
      </body>
    </html>
  );
}
