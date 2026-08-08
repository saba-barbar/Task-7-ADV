import img1 from "../assets/MostPopular/Rectangle1.png";
import img2 from "../assets/MostPopular/Rectangle2.png";
import img3 from "../assets/MostPopular/Rectangle3.png";
import img4 from "../assets/MostPopular/Rectangle4.png";


import icon1 from "../assets/MostPopular/Icons/icon_one-day.svg";
import icon2 from "../assets/MostPopular/Icons/icon_map.svg";
import icon3 from "../assets/MostPopular/Icons/icon_discount.svg";
import icon4 from "../assets/MostPopular/Icons/icon_support.svg";

import icon5 from "../assets/MostPopular/Icons/icon_mountain-bike.svg";
import icon6 from "../assets/MostPopular/Icons/icon_guide.svg";
import icon7 from "../assets/MostPopular/Icons/icon_water.svg";

import icon8 from "../assets/MostPopular/Icons/icon_ticket.svg";
import icon9 from "../assets/MostPopular/Icons/icon_bus.svg";
import icon10 from "../assets/MostPopular/Icons/icon_companion.svg";

import icon11 from "../assets/MostPopular/Icons/icon_driver.svg";
import icon12 from "../assets/MostPopular/Icons/icon_location.svg";
import icon13 from "../assets/MostPopular/Icons/icon_best-price.svg";



export const mostPopularData = [
    {
        image: img1,
        name: "BIKE / RICKSHAW",
        cost: 10,
        details: [
            { image: icon1, label: "Your bike for a day" },
            { image: icon2, label: "City App" },
            { image: icon3, label: "Discount on Rickshaw" },
            { image: icon4, label: "Guaranteed Support" },
        ],
    },
    {
        image: img2,
        name: "BIKE TOURS",
        cost: 30,
        details: [
            { image: icon5, label: "A Mountain Bike Included" },
            { image: icon6, label: "A Guide For You" },
            { image: icon7, label: "Bottle of water" },
            { image: icon4, label: "Guaranteed Support" },
        ],
    },
    {
        image: img3,
        name: "BUS TRIPS",
        cost: 45,
        details: [
            { image: icon8, label: "Park ticket" },
            { image: icon9, label: "Return bus" },
            { image: icon10, label: "Companion" },
            { image: icon4, label: "Guaranteed Support" },
        ],
    },
    {
        image: img4,
        name: "TRANSFER",
        cost: 10,
        details: [
            { image: icon11, label: "Personal Driver" },
            { image: icon12, label: "Wherever You Want" },
            { image: icon13, label: "At the best price" },
            { image: icon4, label: "Guaranteed Support" },
        ],
    },
];