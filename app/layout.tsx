import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DPC Trading Systems",
  description: "Discipline. Patience. Consistency.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
