import Image, { StaticImageData } from 'next/image';

interface CardProps {
    image: StaticImageData;
    title: string;
    desc: string;
}

function Cards({ image, title, desc }: CardProps) {
    return (
        <div className='flex flex-col px-2'>
            <Image
                src={image}
                alt="img"
                className="w-full h-75.75 rounded-3xl mb-5 object-cover"
            />
            <div className="h-20 mt-3">
                <h3 className="text-2xl text-black font-bold mb-3">{title}</h3>
            </div>
            <div>
                <p className="text-lg text-[#333333] font-normal">{desc}</p>
            </div>
        </div>
    )
}

export default Cards

