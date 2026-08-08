import Image from "next/image";
import img from "../../assets/SpecialOrganizations/specialOffers.svg";

export default function SpecialOffers() {
    return (
        <section className="relative bg-[#ffb47b] w-full overflow-visible mt-27 lg:mt-37.5 flex flex-col-reverse lg:flex-row justify-center min-[1440px]:justify-between items-center">
            <div className="px-3 lg:px-62.5 py-20">
                <div className="flex items-center justify-start">
                    <div className=" w-full lg:w-142.25 min-h-82.5 p-7.5 rounded-3xl   bg-white/25  flex flex-col justify-center items-center  text-center   gap-8 z-10">
                        <h2 className="text-2xl lg:text-[32px]  font-extrabold leading-[100%] text-black">
                            Get Special Offers for Organizations
                        </h2>
                        <p className="text-base lg:text-[18px] font-normal leading-6.5 text-[#000000]">
                            Lorem Ipsum is simply dummy text of the printing and typesetting
                            industry. Lorem Ipsum has been the industry's standard dummy text
                            ever since the 1500s.
                        </p>
                        <button   className=" w-53  h-11.75 bg-[#FA8B02] rounded-[50px] px-6 py-2.5 text-white text-xl font-semibold " >
                            Contact Us
                        </button>
                    </div>
                </div>
            </div>
            <Image src={img} alt="offers" width={427} height={600} loading="lazy"
                className=" hidden min-[1440px]:block absolute right-62.5 -top-27.5 w-106.75 h-150 object-contain z-20 " />
        </section>
    );
}