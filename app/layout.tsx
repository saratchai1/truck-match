import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EmptyTrip Match กนอ.",
  description: "Demo platform for matching empty truck trips in IEAT industrial estates.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
