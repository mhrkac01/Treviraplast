import ServiceCard from "../ui/ServicesCard"

import photo1 from "../../assets/images/WhatsApp Image 2026-12-07 at 21.58.17 (1).jpeg"
import photo2 from "../../assets/images/billboard.jpg"
import photo3 from "../../assets/images/restoran 3.jpeg"
import photo4 from "../../assets/images/sator.jpg"
import photo5 from "../../assets/images/kamion 2.jpeg"

const servicesData = [
  {
    number: "01",
    image: photo5,
    heading: "Cerade za kamione i prikolice",
    description: "Izrađujemo visokokvalitetne i dugotrajne proizvode, prilagođene specifičnim zahtjevima, namjenama i potrebama naših klijenata.",
    features: ["Precizna izrada po mjeri", "Visokokvalitetni materijali", "Za sve vrste vozila i prikolica"]
  },

  {
    number: "02",
    image: photo1,
    heading: "Cerade, tende i prekrivači",
    description: "Izrada kvalitetnih i izdržljivih proizvoda prilagođenih različitim namjenama i potrebama naših klijenata.",
    features: ["Izrada po mjeri", "Kvalitetni materijali", "Različite dimenzije"]
  },
  {
    number: "03",
    image: photo2,
    heading: "Reklamni materijali",
    description: "Obrada i izrada reklamnih površina uz preciznu izvedbu i pažnju posvećenu svakom detalju.",
    features: ["Reklamni bilbordi", "Reklamni baneri", "Precizna obrada"]
  },
  {
    number: "04",
    image: photo3,
    heading: "Zavjese za terase",
    description: "Praktična rješenja za zaštitu terasa od vjetra, kiše i drugih vremenskih uvjeta.",
    features: ["Izrada po mjeri", "Prozirne folije", "Zaštita od vremenskih uvjeta"]
  },
  {
    number: "05",
    image: photo4,
    heading: "Šatori",
    description: "Izrada funkcionalnih šatora različitih dimenzija za razne namjene.",
    features: ["Izrada po narudžbi", "Različite dimenzije", "Kvalitetna izvedba"]
  }
]

export default function ServicesMain() {
  return (
    <section className="w-full py-10 md:py-[60px]">
      <div className="mx-auto max-w-[1600px] px-4 md:px-6">

        <div className="mb-10 flex flex-col items-center md:mb-14">
          <h2 className="mb-5 text-center font-[Sansation] text-3xl font-bold text-white md:text-4xl">
            Naše usluge
          </h2>
          <div className="h-[3px] w-[150px] bg-white"></div>
        </div>

        <div className="flex flex-col gap-8 md:gap-10">
          {servicesData.map((service) => (
            <ServiceCard
              key={service.number}
              {...service}
            />
          ))}
        </div>

      </div>
    </section>
  )
}