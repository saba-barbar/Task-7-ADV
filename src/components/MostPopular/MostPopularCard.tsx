import Image, { StaticImageData } from "next/image";


interface DetailItem {
    image: StaticImageData;
    label: string;
}

interface PopularCardProps {
    image: StaticImageData;
    name: string;
    cost: number | string;
    details: DetailItem[];
}

function MostPopularCard({ image, name, cost, details }: PopularCardProps) {
    return (
        <div data-aos="flip-right" className="w-full">
            <Image
                src={image}
                alt="img"
                className="w-full h-85 object-cover rounded-t-3xl mb-6.25"
            />

            <h3 className="text-black text-xl font-extrabold mb-4">
                {name}
            </h3>

            <p className="text-[#333333] text-xl font-normal mb-4">
                € <span className="text-[#FA8B02] text-5xl font-bold">{cost}</span>/day
            </p>

            <ul className="flex flex-col gap-4 mb-4">
                {details.map((feature, index) => (
                    <li key={index} className="flex gap-2">
                        <Image src={feature.image} alt="icon" />
                        <span className="text-[#333333] text-lg font-normal">
                            {feature.label}
                        </span>
                    </li>
                ))}
            </ul>

            <button className="w-full text-[#FA8B02] text-xl font-semibold border border-[#FA8B02] rounded-[50px] py-3 px-6">
                Book Now
            </button>
        </div>
    )
}

export default MostPopularCard


