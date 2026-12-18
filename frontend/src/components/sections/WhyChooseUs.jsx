import Card from "../ui/Card"

const qualityIcon = <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
</svg>

const realizationIcon = <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
</svg>

const individualIcon = <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
</svg>

const fastIcon = <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
</svg>

export default function WhyChooseUs(){
    return(
        <div className="mx-auto mt-10 flex max-w-[1600px] flex-col items-center px-4 md:px-8">
            <h2 className="mb-5 text-center font-[Sansation] text-3xl font-bold md:text-4xl">Zašto odabrati nas?</h2>
            <div className="mb-8 h-[3px] w-[150px] bg-black md:mb-10"></div>
            <div className="grid w-full grid-cols-1 justify-items-center gap-10 sm:grid-cols-2 xl:grid-cols-4">
            <Card icon = {qualityIcon} heading = "Kvaliteta i pouzdanost" text="Naglasak na profesionalnosti, kvaliteti izrade i zadovoljstvu klijenata"/>
            <Card icon = {individualIcon} heading = "Individualni pristup" text="Prilagodba željama i potrebama svakog klijenta uz pažljivu izradu i posvećenost svakom detalju"/>
            <Card icon = {realizationIcon} heading = "Od ideje do realizacije" text="Svaki projekt precizno provodimo od početne zamisli do završne izrade proizvoda"/>
            <Card icon = {fastIcon} heading = "Brzina i efektivnost" text="Brza i učinkovita izrada svake narudžbe, uz maksimalnu pažnju prema kvaliteti izvedbe."/>
        </div>
        </div>
)
    
}