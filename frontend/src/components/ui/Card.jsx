export default function Card({ icon, heading, text }) {
  return (
    <div className="group flex min-h-[380px] w-full max-w-[275px] flex-col items-center justify-between rounded-2xl border-2 border-white bg-white p-7 shadow-lg shadow-black/30 transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-500 hover:bg-white hover:shadow-xl hover:shadow-orange-500/20">
      
      {/* Ikona: u mirovanju tamna (#0f172a) s narančastom ikonom, na hover narančasta s bijelom ikonom */}
      <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[#0f172a] p-5 text-orange-500 transition-all duration-300 group-hover:scale-105 group-hover:bg-orange-500 group-hover:text-white [&>svg]:h-full [&>svg]:w-full">
        {icon}
      </div>

      {/* Linija: širi se na hover */}
      <div className="h-[3px] w-16 shrink-0 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-full" />

      {/* Naslov i opis */}
      <div className="flex flex-col items-center gap-2">
        <h3 className="text-center text-lg font-extrabold uppercase tracking-tight text-[#0f172a]">
          {heading}
        </h3>
        <p className="text-center text-sm leading-relaxed text-[#0f172a]/80">
          {text}
        </p>
      </div>

    </div>
  );
}