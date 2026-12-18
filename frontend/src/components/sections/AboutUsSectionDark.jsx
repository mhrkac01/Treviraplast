export default function AboutUsSectionDark({ slika }) {
  return (
    <section className="bg-[#0f172a] px-4 py-12 text-white md:px-8 md:py-16">
      <div className="mx-auto max-w-[1600px]">

        {/* Section heading */}
        <div className="mb-8 text-center md:mb-12">
          <h2 className="font-[Sansation] text-3xl font-bold md:text-4xl">
            Ukratko o nama
          </h2>
          <div className="mx-auto mt-3 h-[3px] w-[150px] bg-white" />
        </div>

        {/* Section content */}
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">

          {/* Image */} 
          <div className="flex justify-center">
            <img
              src={slika}
              alt="O nama"
              className="aspect-square w-64 rounded-full border-2 border-white/15 object-cover shadow-2xl md:w-80"
            />
          </div>

          {/* Text */}
          <div className="space-y-4 text-center text-base leading-relaxed text-slate-300 md:text-left md:text-lg">
            <p>
              Proizvodimo i obrađujemo proizvode od plastificiranog tekstila s
              naglaskom na izdržljivost, preciznu izradu i prilagodbu svakom
              prostoru.
            </p>

            <p>
              Svakom projektu pristupamo individualno — od prvog dogovora i
              izmjere do gotovog rješenja koje traje godinama.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}