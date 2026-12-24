import ImageCard from "../ui/ImageCard"
import photo1 from "../../assets/images/WhatsApp Image 2026-12-07 at 21.58.18 (2).jpeg"
import photo2 from "../../assets/images/WhatsApp Image 2026-12-07 at 21.58.18.jpeg"
import photo3 from "../../assets/images/restoran 3.jpeg"
import photo4 from "../../assets/images/billboard.jpg"
import photo5 from "../../assets/images/sator.jpg"



export default function OurServices(){  
    return(
         <div className="mx-auto mb-12 flex max-w-[1600px] flex-col items-center px-4 md:mb-20 md:px-8 bg-white">
                <h2 className="mb-5 text-center font-[Sansation] text-3xl font-bold md:text-4xl">Usluge koje pružamo</h2>
                <div className="mb-8 h-[3px] w-[150px] bg-black md:mb-10"></div>
                <div className="grid w-full grid-cols-1 justify-items-center gap-10 sm:grid-cols-2 md:gap-12 xl:grid-cols-4 xl:gap-10">
                    <ImageCard image = {photo1} alt="" heading = "Cerade, tende, prekrivači" text="Izrada kvalitetnih i izdržljivih proizvoda prilagođenih različitim namjenama i potrebama naših klijenata.    "/>
                    <ImageCard image = {photo4} alt="" heading = "Obrada reklamnih bilborda i banera" text="Obrada i izrada reklamnih površina uz preciznu izvedbu i pažnju posvećenu svakom detalju."/>
                    <ImageCard image = {photo3} alt="" heading = "Zavjese za terase s folijom" text="Praktična rješenja za zaštitu terasa od vjetra, kiše i drugih vremenskih uvjeta tijekom cijele godine."/>
                    <ImageCard image = {photo5} alt="" heading = "Šatori" text="Izrada funkcionalnih šatora različitih dimenzija za razne namjene, uz naglasak na kvalitu i dugotrajnost."/>
                </div>
            </div>
);
}