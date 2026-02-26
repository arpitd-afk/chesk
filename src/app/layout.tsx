import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChessMaster Academy | Online Chess Learning Platform",
  description:
    "The ultimate multi-tenant SaaS platform for online chess academies. Manage students, coaches, classes, tournaments, and more — all in one place.",
  keywords:
    "chess academy, online chess, chess learning, chess coaching, chess tournaments",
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
