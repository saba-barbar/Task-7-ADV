import { mostPopularData } from "@/data/MostPopular";
import MostPopularCard from "./MostPopularCard";


export default function MostPopular() {
    return (
        <div className="w-full px-[5.12%] lg:px-[13.02%] mt-30">
            <h2 className="text-black text-[32px] font-extrabold">
                The Most Popular Packages
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-8 mt-15">
                {mostPopularData.map((card, index) => (
                    <MostPopularCard
                        key={index}
                        image={card.image}
                        name={card.name}
                        cost={card.cost}
                        details={card.details}
                    />
                ))}
            </div>
        </div>
    );
}
