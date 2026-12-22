import HeroPage from "../components/sections/HeroPage"
import ContactSection from "../components/sections/ContactSection";
import LocationSection from "../components/sections/LocationSection";
import { Helmet } from "react-helmet-async";

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Kontakt | Treviraplast – Zatražite ponudu</title>

        <meta
          name="description"
          content="Kontaktirajte Treviraplast za informacije i ponude vezane uz izradu cerada, tendi, prekrivača i šatora po mjeri."
        />

        <link
          rel="canonical"
          href="https://treviraplast.vercel.app/kontakt"
        />
      </Helmet>
      <HeroPage naslov={["Kontakt"]} tekst="" />
      <ContactSection />
      <LocationSection />
    </>
  );
}