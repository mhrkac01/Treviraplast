import GoogleMap from "./GoogleMap";

export default function LocationSection() {
  return (
    <section className="h-full w-full bg-[#0f172a] py-12 md:py-20">
      <div className="mx-auto mb-8 flex max-w-[1600px] flex-col items-center px-4 text-white md:mb-12">
        <h2 className="font-[Sansation] text-center text-3xl font-extrabold uppercase tracking-tight md:text-4xl">
          Kako do nas?
        </h2>
        {/* Optional orange accent bar matching your cards */}
        <div className="mt-4 h-[3px] w-16 rounded-full bg-orange-500" />
      </div>

      <GoogleMap />
    </section>
  );
}