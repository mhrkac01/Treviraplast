export default function Card({ icon, heading }) {
  return (
    <div className="group flex h-[330px] w-full max-w-[275px] flex-col items-center justify-between rounded-2xl border-2 border-white bg-white p-7 shadow-lg shadow-black/30 transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-500 hover:bg-whitehover:shadow-xl hover:shadow-orange-500/20">
      
      {/* Ikona: u mirovanju tamna (#0f172a) s narančastom ikonom, na hover narančasta s bijelom ikonom */}
      <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[#0f172a] p-5 text-orange-500 transition-all duration-300 group-hover:scale-105 group-hover:bg-orange-500 group-hover:text-white [&>svg]:h-full [&>svg]:w-full">
        {icon}
      </div>

      {/* Linija: širi se na hover */}
      <div className="h-[3px] w-16 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-full" />

      {/* Naslov: iz #0f172a prelazi u bijelu */}
      <h3 className="text-center text-xl font-extrabold uppercase tracking-tight text-[#0f172a] transition-colors duration-300">
        {heading}
      </h3>

    </div>
  );
}