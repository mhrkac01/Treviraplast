import HeroPage from "../components/sections/HeroPage"
import AboutUsSectionLight from "../components/sections/AboutUsSectionLight"
import OurAdvantages from "../components/sections/OurAdvantages";
import ImportantNumbers from "../components/sections/ImportantNumbers";

import photo from "../assets/images/AboutUs.jpg"

export default function AboutUs() {
  return (<>
    <HeroPage naslov="O nama" tekst="" />
    <AboutUsSectionLight slika={photo}/>
    <ImportantNumbers />
    <OurAdvantages />
    </>
  );
}