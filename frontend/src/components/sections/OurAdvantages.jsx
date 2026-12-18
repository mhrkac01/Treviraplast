import ImageCard from "../ui/ImageCard"

import photo1 from "../../assets/images/professional.jpg"
import photo2 from "../../assets/images/quality.jpg"
import photo3 from "../../assets/images/fastDelivery.jpg"
import photo4 from "../../assets/images/guarantee.jpg"

export default function OurAdvantages() {
    return (
        <section className="w-full py-12 md:py-16">
            <div className="flex flex-col items-center px-4">
                <h2 className="mb-5 text-center font-[Sansation] text-3xl font-bold text-black md:text-4xl">
                    Naše prednosti
                </h2>

                <div className="mb-8 h-[3px] w-[150px] bg-black md:mb-10"></div>
            </div>
            <div className="mx-auto grid max-w-[1600px] grid-cols-1 justify-items-center gap-8 px-4 sm:grid-cols-2 md:px-8 xl:grid-cols-4">

                <ImageCard
                    image={photo1}
                    alt=""
                    heading="Profesionalnost"
                    text="Profesionalan pristup svakom projektu uz pažnju posvećenu detaljima i potrebama naših klijenata."
                />

                <ImageCard
                    image={photo2}
                    alt=""
                    heading="Kvaliteta izrade"
                    text="Koristimo kvalitetne materijale i pažljivo izrađujemo svaki proizvod kako bismo osigurali dugotrajnost."
                />

                <ImageCard
                    image={photo3}
                    alt=""
                    heading="Brza isporuka"
                    text="Organiziramo izradu i isporuku kako bismo osigurali pouzdanu uslugu u dogovorenim rokovima."
                />

                <ImageCard
                    image={photo4}
                    alt=""
                    heading="Jamstvo kvalitete"
                    text="Iza svakog proizvoda stojimo kvalitetnom izradom i posvećenošću zadovoljstvu naših klijenata."
                />

            </div>
        </section>
    )
}