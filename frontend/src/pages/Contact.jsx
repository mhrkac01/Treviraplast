import HeroPage from "../components/sections/HeroPage"
import ContactSection from "../components/sections/ContactSection";
import LocationSection from "../components/sections/LocationSection";
export default function Contact() {
  return (
    <>
      <HeroPage naslov={["Kontakt"]} tekst="" />
      <ContactSection />
      <LocationSection />
    </>
  );
}