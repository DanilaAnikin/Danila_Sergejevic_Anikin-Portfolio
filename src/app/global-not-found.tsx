import type { Metadata } from "next";
import Link from "next/link";
import { person } from "@/content/shared";
import { plex, plexMono } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${plex.variable} ${plexMono.variable}`}>
      <body>
        <main className="wrap not-found">
          <p className="role">404</p>
          <h1>This page does not exist.</h1>
          <p>
            <Link href="/">{person.name}</Link>
          </p>
        </main>
      </body>
    </html>
  );
}
