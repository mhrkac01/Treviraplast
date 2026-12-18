export default function ServiceCard({
  image,
  number,
  heading,
  description,
  features = []
}) {
  return (
    <div className="group flex w-full h-auto md:h-[450px] min-w-0 flex-col overflow-hidden rounded-2xl border-2 border-[#0f172a] bg-[#0f172a] shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-500 md:flex-row">

      {/* Image */}
      <div className="h-64 w-full shrink-0 overflow-hidden md:h-full md:w-[40%]">
        <img
          src={image}
          alt={heading}
          className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col justify-center p-8 md:p-12">
        <span className="mb-3 text-lg font-black tracking-wider text-orange-500">
          {number}
        </span>

        <h3 className="mb-4 text-2xl font-extrabold uppercase text-white md:text-3xl">
          {heading}
        </h3>

        <div className="mb-5 h-[3px] w-16 shrink-0 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-28" />

        <p className="mb-6 max-w-2xl text-base leading-relaxed text-slate-300">
          {description}
        </p>

        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {features.map((feature, index) => (
            <li
              key={index}
              className="flex items-center gap-3 text-sm font-medium text-white"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-orange-500" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}