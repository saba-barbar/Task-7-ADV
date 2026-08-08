'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Open_Sans, Pacifico } from 'next/font/google';
import { Globe2, UsersRound, ChevronDown, Search } from 'lucide-react';
import hero1 from '../../assets/home-Hero.png';
import hero2 from '../../assets/about-Hero.png';
import { searchFields, heroContent } from '@/data/heroData';

const pacifico = Pacifico({
    subsets: ['latin'],
    weight: '400',
});
type HeroProps = {
    homeHero?: boolean;
};
export default function Hero({ homeHero }: HeroProps) {
    const [searchOpen, setSearchOpen] = useState(false);
    const content = homeHero ? heroContent.home : heroContent.about;
    return (
        <div className="w-full h-screen relative overflow-hidden">
            <Image src={homeHero ? hero1 : hero2} alt="hero" fill className="object-cover" />
            <div className={`absolute left-1/2 -translate-x-1/2 text-center z-20 w-[90%] ${homeHero ? "top-[42%] -translate-y-1/2" : "top-[50%] -translate-y-1/2"}`}>
                <h1 className={`${pacifico.className} text-[30px] lg:text-7xl text-white mb-8 mt-12 lg-mt-0`}>
                    {content.title}
                </h1>
                <p className={`${homeHero ? 'hidden lg:block text-xl' : ' max-w-211.75 mx-auto'} text-[16px] lg:text-xl text-white font-bold mb-6`}>{content.subtitle}</p>
                {homeHero && (
                    <button onClick={() => setSearchOpen(!searchOpen)} className="lg:hidden mt-6 px-5 py-2 bg-[#FA8B02] text-white rounded-full">
                        {searchOpen ? 'Close Search' : 'Open Search'}
                    </button>
                )}
                {!homeHero && (
                    <button className="bg-transparent text-[16px] lg:text-xl text-white font-semibold border border-white px-6 py-3 rounded-full">
                        {content.button}
                    </button>
                )}
            </div>
            {homeHero && (
                <>
                    {searchOpen && (
                        <div onClick={() => setSearchOpen(false)} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden" />
                    )}
                    <div className={`absolute top-[60%] md:top-[72%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[94%] lg:w-[75%] bg-[#FFFFFF33] rounded-xl p-2 md:p-4 z-50 ${searchOpen ? 'fixed top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2' : 'opacity-0 pointer-events-none'} lg:opacity-100 lg:pointer-events-auto`}>
                        <div className="flex">
                            <div className="flex items-center gap-2 px-3 py-2 md:p-4 bg-white text-[#FA8B02] rounded-tl-xl">
                                <Globe2 size={20} />
                                <span className="text-xs sm:text-sm md:text-base">Public Tours</span>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-2 md:p-4 bg-[#FFFFFF66] text-white rounded-tr-xl">
                                <UsersRound size={20} />
                                <span className="text-xs sm:text-sm md:text-base">Private Tours</span>
                            </div>
                        </div>
                        <div className="p-4 rounded-b-xl rounded-tr-xl bg-white text-black grid gap-3 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                            {searchFields.map((field) => {
                                const Icon = field.icon;
                                return (
                                    <div className="p-2 md:p-3 flex flex-col gap-1" key={field.id}>
                                        <div className="flex items-center gap-2">
                                            <Icon size={16} className="md:w-5 md:h-5" />
                                            <h4 className="text-xs sm:text-sm lg:text-base">
                                                {field.title}
                                            </h4>
                                        </div>
                                        <div className="flex justify-between items-center text-[#b0b0b0]">
                                            <span className="text-xs sm:text-sm">{field.placeholder}</span>
                                            <ChevronDown size={16} />
                                        </div>
                                    </div>);
                            })}
                            <button className="rounded-xl bg-[#FA8B02] p-3 md:p-5 flex justify-center items-center">
                                <Search size={25} color="white" />
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}