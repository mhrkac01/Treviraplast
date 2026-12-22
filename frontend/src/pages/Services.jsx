import HeroPage from "../components/sections/HeroPage"
import ServiceMain from "../components/sections/ServicesMain";
import { Helmet } from "react-helmet-async";

export default function Services() {
  return (
  <>
    <Helmet>
        <title>Naše usluge | Izrada cerada i tendi – Treviraplast</title>

        <meta
          name="description"
          content="Pogledajte ponudu Treviraplast usluga: izrada cerada, tendi, prekrivača za bazene, šatora i drugih tekstilnih proizvoda po mjeri."
        />

        <link
          rel="canonical"
          href="https://treviraplast.vercel.app/usluge"
        />
      </Helmet>
    <HeroPage  naslov="Usluge" tekst="" />
    <ServiceMain />
    </>
  );
}