import Image, { StaticImageData } from 'next/image';

interface AboutCardProps {
    icon: StaticImageData;
    text: string;
    index?: number;
}

function ACard({ icon, text, index }: AboutCardProps) {
    return (
        <div className=" bg-[#FFFFFF4D] flex flex-col justify-center items-center p-6 sm:p-8 gap-4 rounded-3xl w-full sm:w-62.5 md:w-55 lg:w-62.5 xl:w-65 h-auto min-h-40  " >
            <Image src={icon} alt={index !== undefined ? `icon-${index}` : 'icon'} width={60} height={60} />
            <p className="text-base sm:text-lg lg:text-xl text-black font-semibold text-center">
                {text}
            </p>
        </div>
    )
}

export default ACard



