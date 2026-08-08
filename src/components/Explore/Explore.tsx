'use client';

import { useEffect, useState, useMemo, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { exploreCards } from '@/data/exploreData';
import ExplorCard from './ExplorCard';

export default function Explore() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [visibleCards, setVisibleCards] = useState(1);
    const [cardWidth, setCardWidth] = useState(0);
    const [currentIndex, setCurrentIndex] = useState(0);
    const gap = 20;
    const totalItems = exploreCards.length;

    const updateLayout = useCallback(() => {
        let count = 1;
        if (window.innerWidth >= 1280) {
            count = 4;
        } else if (window.innerWidth >= 768) {
            count = 2;
        } else {
            count = 1;
        }
        setVisibleCards(count);
        if (containerRef.current) {
            const containerWidth = containerRef.current.offsetWidth;
            const totalGap = gap * (count - 1);
            const width = (containerWidth - totalGap) / count;
            setCardWidth(width);
        }
        setCurrentIndex(0);
    }, []);

    useEffect(() => {
        updateLayout();
        window.addEventListener('resize', updateLayout);
        return () => {
            window.removeEventListener('resize', updateLayout);
        };
    }, [updateLayout]);
    const nextSlide = useCallback(() => {
        if (currentIndex < totalItems - visibleCards) {
            setCurrentIndex(prev => prev + 1);
        }
    }, [currentIndex, totalItems, visibleCards]);

    const prevSlide = useCallback(() => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
        }
    }, [currentIndex]);

    const translateX = useMemo(() => {
        return (cardWidth + gap) * currentIndex;
    }, [cardWidth, currentIndex]);

    return (
        <section className="px-[5.12%] lg:px-[13.02%] mt-32">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold"> Explore Our Popular Destinations</h3>
                <div className="flex gap-3">
                    <button onClick={prevSlide} disabled={currentIndex === 0} className=" w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-200  flex items-center justify-center transition-all duration-300 active:bg-[#FA8B02] disabled:opacity-50 ">
                        <ChevronLeft size={18} />
                    </button>
                    <button onClick={nextSlide} disabled={currentIndex >= totalItems - visibleCards} className=" w-10 h-10 md:w-12 md:h-12 rounded-full  bg-gray-200 flex items-center justify-center transition-all duration-300 active:bg-[#FA8B02] disabled:opacity-50 " >
                        <ChevronRight size={18} />
                    </button>
                </div>
            </div>
            <div className="overflow-hidden w-full" ref={containerRef} >
                <div
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ gap: `${gap}px`, transform: `translateX(-${translateX}px)`, width: 'max-content' }} >
                    {exploreCards.map((card, index) => (
                        <div key={index} style={{ width: `${cardWidth}px`, flex: '0 0 auto' }} >
                            <ExplorCard
                                image={card.image}
                                title={card.title}
                                price={card.price}
                                day={card.day}
                                date={card.date}
                                desc={card.desc}
                                index={index}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}