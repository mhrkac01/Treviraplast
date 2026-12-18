import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

// Keep these outside the component, so they are created only once
const initParticles = async (engine) => {
  await loadSlim(engine);
};

const options = {
  fullScreen: { enable: false },
  background: { color: "transparent" },
  detectRetina: true,
  particles: {
    number: { value: 50, density: { enable: true } },
    paint: { fill: { enable: true, color: { value: "#f97316" } } },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: { min: 1, max: 4 } },
    move: { enable: true, speed: 1 },
    links: { enable: true, distance: 150, color: "#f97316", opacity: 0.2, width: 1 },
  },
  interactivity: {
    detectsOn: "window", // so hover works even with text on top
    events: { onHover: { enable: true, mode: "grab" } },
    modes: { grab: { distance: 150, links: { opacity: 0.5 } } },
  },
};

export default function ParticlesBackground() {
  return (
    <ParticlesProvider init={initParticles}>
      <Particles
        id="tsparticles"
        className="pointer-events-none absolute inset-0 z-0"
        options={options}
      />
    </ParticlesProvider>
  );
}