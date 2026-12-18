// import { Link } from "react-router-dom";
// import logo from "../../assets/icons/LogoWhite.svg";

// const links = [
//   { path: "/", name: "Početna" },
//   { path: "/o-nama", name: "O nama" },
//   { path: "/usluge", name: "Usluge" },
//   { path: "/kontakt", name: "Kontakt" },
// ];

// export default function Footer() {
//   return (
//     <div className="mx-auto min-h-[500px] bg-[#0f172a] mt-20 rounded-t-3xl">
//       <div className="mx-auto max-w-[1100px] px-6 pt-16 pb-10 grid grid-cols-3 gap-12 items-start">

//         {/* Column 1: logo + text */}
//         <div className="flex flex-col gap-4">
//           <img src={logo} alt="Logo" className="size-24" />
//           <p className="text-lg text-gray-300 max-w-xs">
//             Izrada i obrada proizvoda od plastificiranog tekstila po vašoj mjeri.
//           </p>
//         </div>

//         {/* Column 2: links */}
//         <div className="flex flex-col gap-4">
//           <h4 className="text-lg font-bold text-white">Poveznice</h4>
//           <ul className="flex flex-col gap-3">
//             {links.map((link) => (
//               <li key={link.path}>
//                 <Link to={link.path} className="text-gray-300 hover:text-orange-400">
//                   {link.name}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Column 3: contact */}
//         <div className="flex flex-col gap-4">
//           <h4 className="text-lg font-bold text-white">Kontakt</h4>
//           <div className="flex flex-col gap-3 text-gray-300">
//             <span>Fra Filipa Čuturića 6,<br/>
//                 88240 Posušje,<br/> Bosna i Hercegovina
//             </span>
//             <span>mob. 063 831 518</span>
//             <span>tel. 039 682 255</span>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }

import { Link } from "react-router-dom";
import logo from "../../assets/icons/LogoWhite.svg";

const links = [
  { path: "/", name: "Početna" },
  { path: "/o-nama", name: "O nama" },
  { path: "/usluge", name: "Usluge" },
  { path: "/kontakt", name: "Kontakt" },
];

export default function Footer() {
  return (
    <footer className="mt-12 w-full rounded-t-3xl bg-[#0f172a] md:mt-20 md:min-h-[500px]">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 px-6 pb-10 pt-10 text-center md:grid-cols-3 md:justify-items-center md:pt-16 md:text-left">

        {/* Column 1: logo + text */}
        <div className="flex flex-col items-center gap-4 md:items-start">
          <img src={logo} alt="Logo" className="size-20 md:size-24" />
          <p className="max-w-xs text-base text-gray-300 md:text-lg">
            Izrada i obrada proizvoda od plastificiranog tekstila po vašoj mjeri.
          </p>
        </div>

        {/* Column 2: links */}
        <div className="flex flex-col items-center gap-4 md:items-start">
          <h4 className="text-lg font-bold text-white">Poveznice</h4>
          <ul className="flex flex-col items-center gap-1 md:items-start">
            {links.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="inline-block py-2 text-gray-300 hover:text-orange-400"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: contact */}
        <div className="flex flex-col items-center gap-4 md:items-start">
          <h4 className="text-lg font-bold text-white">Kontakt</h4>
          <div className="flex flex-col items-center gap-3 text-gray-300 md:items-start">
            <address className="not-italic">
              Fra Filipa Čuturića 6,
              <br />
              88240 Posušje,
              <br />
              Bosna i Hercegovina
            </address>

            <a href="tel:+38763831518" className="py-1 hover:text-orange-400">
              mob. 063 831 518
            </a>
            <a href="tel:+38739682255" className="py-1 hover:text-orange-400">
              tel. 039 682 255
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}