import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hoopra Search - Advanced Search Engine",
  description: "Experience the next generation of search with Hoopra Search - fast, intelligent, and AI-powered",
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
