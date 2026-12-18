import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import CardSlider from "../ui/CardSlider";
import ParticlesBackground from "../ui/ParticlesBackground";

export default function Hero({ naslovi, tekst, slike }) {
  const [trenutniNaslov, setTrenutniNaslov] = useState(0);
  const [vidljiv, setVidljiv] = useState(true);

  useEffect(() => {
    if (naslovi.length < 2) return;

    let timeout;

    const interval = setInterval(() => {
      setVidljiv(false);

      timeout = setTimeout(() => {
        setTrenutniNaslov((trenutni) => (trenutni + 1) % naslovi.length);
        setVidljiv(true);
      }, 500);
    }, 7000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [naslovi]);

  return (
    <section className="relative overflow-hidden flex min-h-screen items-center bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#7c2d12] px-4 pb-20 pt-24 text-white md:px-8 md:pb-28">
      <ParticlesBackground />
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-orange-500/25 blur-3xl md:size-[500px]"
      />

      {/* Main content */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-10 text-center md:grid-cols-2 md:justify-stretch md:text-left">

        {/* Text content */}
        <div>
          <div className="grid">
            {naslovi.map((naslov, index) => (
              <h1
                key={index}
                className={`font-[Sansation] col-start-1 row-start-1 break-words font-bold leading-tight transition-all duration-500 text-5xl lg:text-7xl xl:text-8xl ${
                  index === trenutniNaslov && vidljiv
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }`}
              >
                {naslov}
              </h1>
            ))}
          </div>

          <p className="mx-auto mt-4 max-w-xl text-base text-slate-300 md:mx-0 md:text-lg">
            {tekst}
          </p>

          {/* Buttons */}
          {/* Buttons */}
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap md:justify-start">
            <Link
              to="/kontakt"
              className="w-64 rounded-lg bg-orange-500 px-6 py-3 text-center font-semibold shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:bg-orange-600 sm:w-auto"
            >
              Zatražite narudžbu
            </Link>

            <Link
              to="/usluge"
              className="w-64 rounded-lg border border-slate-600 bg-slate-800/60 px-6 py-3 text-center font-semibold backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-800 sm:w-auto"
            >
              Naš rad
            </Link>
          </div>
        </div>

        {/* Image slider */}
        <div className="w-full overflow-hidden">
          <CardSlider slike={slike} />
        </div>

      </div>

      {/* Bottom wave */}
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-12 w-full fill-white md:h-20"
      >
        <path d="M0 55 C180 105 340 95 520 60 C700 25 820 5 1000 40 C1180 75 1320 70 1440 20 L1440 100 L0 100 Z" />
      </svg>

    </section>
  );
}