import type { ReactNode } from "react";
import "../globals.css";

export const metadata = {
  title: "Startup Internal Metrics Dashboard",
  description: "Internal dashboard for startup metrics"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-8">
          <header className="mb-6 flex items-center justify-between">
            <h1 className="text-xl font-semibold tracking-tight text-foreground">
              Startup Internal Metrics
            </h1>
          </header>
          <main className="flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}

