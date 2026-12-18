export default function AboutUsSectionLight({ slika }) {
  return (
    <section className="bg-white px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-[1600px]">

        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">

          {/* Image */}
          <div className="flex justify-center">
            <img
              src={slika}
              alt="O nama"
              className="aspect-square w-64 rounded-full object-cover shadow-2xl md:w-80"
            />
          </div>

          {/* Text content */}
          <div>

            {/* Heading */}
            <div className="mb-8 text-center md:text-left">
              <h2 className="font-[Sansation] text-3xl font-bold md:text-4xl">
                Ukratko o nama
              </h2>

              <div className="mx-auto mt-3 h-[3px] w-[150px] bg-black md:mx-0" />
            </div>

            {/* Description */}
            <div className="space-y-4 text-center text-base leading-relaxed md:text-left md:text-lg">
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
      </div>
    </section>
  );
}