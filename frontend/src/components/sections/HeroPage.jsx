import { Link } from "react-router-dom";
import ParticlesBackground from "../ui/ParticlesBackground";
export default function HeroPage({ naslov, tekst }) {
  return (
    <section className="relative flex min-h-[46vh] items-center overflow-hidden bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#7c2d12] px-4 pb-20 pt-28 text-white md:px-8 md:pb-24">
      <ParticlesBackground />
      {/* Dodatni suptilni narančasti sjaj u gornjem desnom kutu */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-orange-500/25 blur-3xl md:size-[500px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        <div className="mb-6 md:mb-10">
        <h1 className="break-words font-[Sansation] text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
          {naslov}
        </h1>

        {tekst && (
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300 md:text-lg">
            {tekst}
          </p>
        )}
        </div>
        <div className="mx-auto flex w-fit max-w-full items-center gap-3 md:gap-4">
          <Link to="/" className="whitespace-nowrap">
            Početna
          </Link>

          <div className="h-10 w-px shrink-0 bg-white" />

          <h2>
            {naslov}
          </h2>
        </div>
      </div>

      {/* Wave at the bottom of the hero */}
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-16 w-full fill-white md:h-20"
      >
        <path d="M0 55 C180 105 340 95 520 60 C700 25 820 5 1000 40 C1180 75 1320 70 1440 20 L1440 100 L0 100 Z" />
      </svg>
    </section>
  );
}