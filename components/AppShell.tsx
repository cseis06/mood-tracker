"use client";

import ParticlesBg from "@/components/ParticlesBg";
import Nav from "@/components/Nav";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ParticlesBg />
      <div className="mx-auto max-w-3xl px-4 py-8 text-black/80">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Mood Tracker</h1>
          <Nav />
        </div>
        {children}
      </div>
    </>
  );
}
