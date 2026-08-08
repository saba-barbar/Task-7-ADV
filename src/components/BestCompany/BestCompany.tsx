
import Image from "next/image";
import { bestCompanyData } from "@/data/bestCompanyData";

interface BestCompanyProps {
    isPrimary?: boolean;
}

export default function BestCompany({ isPrimary = true }: BestCompanyProps) {
    const data = isPrimary ? bestCompanyData.primary : bestCompanyData.secondary;

    return (
        <section className="px-5 lg:px-[13.02%] mt-37.5">
            <div className="w-full flex flex-col lg:flex-row lg:items-center lg:justify-between gap-16 text-center lg:text-left">
                <div className="w-full lg:w-1/2 flex justify-center">
                    <div className={`${isPrimary ? "" : "border border-[#EFEFEF] p-3 lg:p-6 rounded-xl"}`}>
                        <Image
                            src={data.image}
                            alt="Best company"
                            className={`rounded-xl object-cover w-full ${isPrimary
                                    ? "lg:w-102.25 lg:h-162.5"
                                    : " lg:w-150 lg:h-129"
                                }`}
                        />
                    </div>
                </div>
                <div className="w-full lg:w-[48%] flex flex-col items-center lg:items-start">
                    <span className="block text-[14px] lg:text-base font-semibold text-[#646464] mb-2">  WELCOME TO OUR SITE! </span>
                    <h3 className="text-2xl md:text-[32px] font-extrabold text-black mb-6 leading-snug">{data.heading} </h3>
                    <p className="text-[14px] md:text-lg text-[#333333] font-normal mb-8 leading-relaxed"> {data.paragraph} </p>

                    <div className="flex flex-wrap justify-center lg:justify-start gap-12.5">
                        {bestCompanyData.stats.map((item, index) => {
                            return (
                                <div key={index} className="w-20">
                                    <h4 className="text-[#FA8B02] text-2xl md:text-[32px] font-bold">  {item.value}</h4>
                                    <span className="text-[12px] md:text-base text-[#646464] font-normal"> {item.label}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
