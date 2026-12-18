export default function ImageCard({ image, alt, heading, text }) {
  return (
    <div className="group flex w-full max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-500/40 hover:shadow-xl hover:shadow-slate-900/10">
      {/* Kontejner za sliku s blagim zoom efektom na hover */}
      <div className="relative h-64 w-full overflow-hidden bg-slate-100">
        <img
          src={image}
          alt={alt || heading}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Suptilni tamni prijelaz na dnu slike */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </div>

      {/* Sadržaj kartice */}
      <div className="flex flex-1 flex-col justify-between p-6 text-center">
        <div>
          <h3 className="text-xl font-bold text-slate-900 transition-colors duration-300 group-hover:text-orange-600">
            {heading}
          </h3>
          <div className="mx-auto mt-2.5 h-[2px] w-10 rounded-full bg-orange-500/70 transition-all duration-300 group-hover:w-16 group-hover:bg-orange-500" />
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
}