import { Award, Users, Briefcase, UserRound } from "lucide-react";

import img1 from "@/assets/BestCompany/Group1.svg";
import img2 from "@/assets/BestCompany/Group2.png";

export const bestCompanyData = {
    primary: {
        image: img1,
        heading: "We are the best company for your visit",
        paragraph: `After decades of experience, and a whole life in Lucca, we offer you
        the most complete tourism service in the city. In addition to having
        bikes and rickshaws to have as much fun as you want, you have the
        choice of tour guides with whom to tour and drivers for your every
        need! We offer packages in the way that you get the most at the
        lowest price. Book with us and we will always be available for you!`,
    },

    secondary: {
        image: img2,
        heading: "We Are The Center Of Lucca To Offer You The Best",
        paragraph: `We are right in the center of Lucca to offer you the real city life!
        With years of experience in practically every tourism sector, with us
        you can find complete packages at the lowest price, to travel and learn
        and have fun all without worries and without stress.`,
    },

    stats: [
        {
            value: "20+",
            label: "Years Experience",
        },
        {
            value: "100+",
            label: "Happy Customer",
        },
        {
            value: "15+",
            label: "Choice of Services",
        },
        {
            value: "10+",
            label: "Professional Guides",
        },
    ],
};