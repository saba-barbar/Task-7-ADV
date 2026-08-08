import { cards } from "@/data/CardsData"
import Cards from "./Cards"


function ContainerCards() {
    return (
        <div className=' w-full px-[5.12%] mt-30 lg:px-[13.02%] grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4 gap-6 '>
            {cards.map((card, index) => (
                <Cards
                    key={index}
                    image={card.image}
                    title={card.title}
                    desc={card.desc}
                />
            ))}

        </div> 
    )
}

export default ContainerCards
