import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arcade LMS",
  description: "Learning Management System with retro arcade style",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-arcade-darker antialiased">
        {children}
      </body>
    </html>
  );
}
