import type { Metadata } from "next";
import { Fraunces, Space_Grotesk } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

const body = Space_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LunaSphere",
  description: "Tarot readings for clarity, focus, and momentum.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} antialiased`}>
        <div className="min-h-screen flex flex-col">
          <div className="flex-1">{children}</div>
          <footer className="border-t border-black/10">
            <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-[color:var(--ink-muted)]">
              <div>
                Contact:{" "}
                <a
                  href="mailto:hello@lunasphere.app"
                  className="text-[color:var(--ink)] underline decoration-[color:var(--accent)] underline-offset-4"
                >
                  hello@lunasphere.app
                </a>
              </div>
              <div className="text-xs uppercase tracking-[0.25em]">
                Turtle Logistics LLC as listed owner.
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
