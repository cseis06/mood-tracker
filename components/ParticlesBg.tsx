"use client";

import { useCallback } from "react";
import { Particles } from "@tsparticles/react";
import type { Engine } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBg() {
  const init = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={init}
      className="fixed inset-0 -z-10 opacity-40"
      options={{
        background: { color: { value: "transparent" } },
        particles: {
          number: { value: 40 },
          color: { value: ["#F7C6D9", "#B7D5E5", "#F9E48D", "#C9D8A2", "#D5C4E3"] },
          move: { enable: true, speed: 1 },
          opacity: { value: 0.3 },
          size: { value: { min: 1, max: 3 } },
          links: { enable: true, color: "#00000022" },
        },
        fullScreen: { enable: false },
      }}
    />
  );
}
