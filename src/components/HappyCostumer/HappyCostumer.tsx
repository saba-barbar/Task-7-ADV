"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CustomerData } from "@/data/CustomerData";
import HappyCostumerCard from "./HappyCostumerCard";

export default function HappyCustomers() {
    const containerRef = useRef<HTMLDivElement | null>(null);

    const [visibleCards, setVisibleCards] = useState(1);
    const [cardWidth, setCardWidth] = useState(0);
    const [currentIndex, setCurrentIndex] = useState(0);

    const gap = 20;
    const totalItems = CustomerData.length;

    const updateLayout = useCallback(() => {
        let count = 1;

        if (window.innerWidth >= 768) {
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

        window.addEventListener("resize", updateLayout);

        return () => {
            window.removeEventListener("resize", updateLayout);
        };
    }, [updateLayout]);

    const nextSlide = useCallback(() => {
        if (currentIndex < totalItems - visibleCards) {
            setCurrentIndex((prev) => prev + 1);
        }
    }, [currentIndex, totalItems, visibleCards]);

    const prevSlide = useCallback(() => {
        if (currentIndex > 0) {
            setCurrentIndex((prev) => prev - 1);
        }
    }, [currentIndex]);

    const translateX = useMemo(() => {
        return (cardWidth + gap) * currentIndex;
    }, [cardWidth, currentIndex]);

    return (
        <section className="px-[5.12%] lg:px-[13.02%] mt-30">
            <div className="flex justify-between items-center gap-3 flex-wrap mb-6">
                <h3 className="text-black text-2xl font-bold">
                    Happy Customers Says
                </h3>

                <div className="flex gap-4">
                    <button
                        onClick={prevSlide}
                        disabled={currentIndex === 0}
                        className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center active:bg-[#FA8B02] disabled:opacity-50"
                    >
                        <ChevronLeft size={20} />
                    </button>

                    <button
                        onClick={nextSlide}
                        disabled={currentIndex >= totalItems - visibleCards}
                        className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center active:bg-[#FA8B02] disabled:opacity-50"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            <div
                ref={containerRef}
                className="overflow-hidden w-full"
            >
                <div
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{
                        gap: `${gap}px`,
                        transform: `translateX(-${translateX}px)`,
                        width: "max-content",
                    }}
                >
                    {CustomerData.map((item, index) => (
                        <div
                            key={index}
                            className="shrink-0"
                            style={{
                                width: `${cardWidth}px`,
                            }}
                        >
                            <HappyCostumerCard
                                name={item.name}
                                content={item.content}
                                img={item.image}
                                icon={item.icon}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}