import { Link } from "react-router-dom";
import slika from "../assets/images/AboutUs.jpg";
import Hero from "../components/sections/HeroHome";
import Card from "../components/ui/Card"
import WhyChooseUs from "../components/sections/WhyChooseUs";
import OurServices from "../components/sections/OurServices";
import AboutUsSection from "../components/sections/AboutUsSectionDark";

import photo1 from "../assets/images/WhatsApp Image 2026-12-07 at 21.58.18 (2).jpeg";
import photo2 from "../assets/images/WhatsApp Image 2026-12-07 at 21.58.18.jpeg";
import photo3 from "../assets/images/WhatsApp Image 2026-12-07 at 21.58.18 (4).jpeg";
import photo4 from "../assets/images/kamion 1.jpeg";
import photo5 from "../assets/images/ostava.jpeg";
import photo6 from "../assets/images/prikolica 2.jpeg";
import photo7 from "../assets/images/restoran 1.jpeg";
import photo8 from "../assets/images/prikolica 3.jpeg";
import { Helmet } from "react-helmet-async";

const slike = [photo1, photo2, photo3, photo4, photo5, photo6, photo7, photo8];

export default function Home() {
  return (
    <>
    <Helmet>
        <title>Treviraplast | Izrada cerada, tendi i prekrivača</title>

        
      <meta
        name="description"
        content="Treviraplast Posušje – izrada cerada, tendi, šatora i prekrivača po mjeri. Kvalitetna rješenja za dom, terase i poslovne objekte u Posušju i Hercegovini."
      />

        <link
          rel="canonical"
          href="https://treviraplast.vercel.app/"
        />
      </Helmet>
    <Hero naslovi={["Izrađujemo po vašoj mjeri", "Zaštita od sunca, kiše i vjetra", "Napravljeno da traje", "Po mjeri za vaš dom i posao"]} tekst="Nudimo izradu i obradu proizvoda od plastificiranog tekstila, uključujući cerade, tende, šatore, bazenske prekrivače, terasne zavjese te reklamne bannere i bilborde." slika={slika} btn={true} slike={slike}/>
    <OurServices/>
    <AboutUsSection slika={slika}/>
    <WhyChooseUs/>
  </>
  );
}