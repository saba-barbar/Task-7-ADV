import { aboutCards } from '@/data/AboutCardData'
import React from 'react'
import ACard from './ACard'

function AboutCards() {
    return (
        <div className="w-full bg-[#ffb47b] mt-55 py-15 px-6 md:px-12lg:px-[100px] xl:px-45 2xl:px-62.5 flex justify-between flex-wrap  gap-6 ">
            {aboutCards.map((card, index) => (
                <ACard
                    key={index}
                    icon={card.icon}
                    text={card.text}
                    index={index}
                />
            ))}
        </div>
    )
}

export default AboutCards

