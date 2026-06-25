import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Theatre Management System",
  description: "Theatre admin dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}