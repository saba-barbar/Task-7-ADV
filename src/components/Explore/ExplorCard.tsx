import Image, { StaticImageData } from 'next/image';
import { CalendarDays, Clock3 } from 'lucide-react';

interface ExploreCardProps {
    image: StaticImageData;
    title: string;
    price: string | number;
    day: string;
    date: string;
    desc: string;
    index?: number;
}

function ExplorCard({ image, title, price, day, date, desc, index }: ExploreCardProps) {
        return (
<div className="flex flex-col min-h-130 px-2">
        <Image  src={image} alt={index !== undefined ? `tour-${index}` : 'tour'} className="mb-5 w-full h-101 rounded-3xl object-cover"/>
        <div className="flex flex-col gap-3">
            <p className="leading-[100%] font-bold text-sm md:text-2xl text-[#333333]">  {title}</p>
            <p className="font-semibold text-sm md:text-lg leading-[100%] text-[#333333]">
                From{' '}
                <span className="text-[#FA8B02] text-lg md:text-2xl font-extrabold"> {price}</span>
            </p>
            <div className="flex justify-between text-[#FA8B02]">
                <div className="flex items-center gap-1.5">
                    <CalendarDays />
                    <span className="font-semibold leading-[100%]"> {day} </span>
                </div>
                <div className="flex items-center gap-1.5">
                    <Clock3 />
                    <span className="font-semibold leading-[100%]"> {date} </span>
                </div>
            </div>
            <p className="text-sm md:text-lg leading-6 text-[#333333]" > {desc}</p>
        </div>
    </div>
);
}
export default ExplorCard
