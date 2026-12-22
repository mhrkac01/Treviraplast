import HeroPage from "../components/sections/HeroPage"
import AboutUsSectionLight from "../components/sections/AboutUsSectionLight"
import OurAdvantages from "../components/sections/OurAdvantages";
import ImportantNumbers from "../components/sections/ImportantNumbers";

import photo from "../assets/images/AboutUs.jpg"

import { Helmet } from "react-helmet-async";

export default function AboutUs() {
  return (
    <>
      <Helmet>
        <title>O nama | Treviraplast</title>

        <meta
          name="description"
          content="Upoznajte Treviraplast i našu djelatnost. Bavimo se izradom cerada, tendi, prekrivača i ostalih proizvoda po mjeri, uz naglasak na kvalitetu i pouzdanost."
        />

        <link
          rel="canonical"
          href="https://treviraplast.vercel.app/o-nama"
        />
      </Helmet>
      <HeroPage naslov="O nama" tekst="" />
      <AboutUsSectionLight slika={photo}/>
      <ImportantNumbers />
      <OurAdvantages />
    </>
  );
}