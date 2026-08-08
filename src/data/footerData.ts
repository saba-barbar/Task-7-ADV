import { IconType } from "react-icons";
import {
    FaTwitter,
    FaFacebookF,
    FaInstagram,
} from "react-icons/fa";
import {
    MdEmail,
    MdLocationOn,
    MdPhone,
} from "react-icons/md";

export interface FooterSection {
    title: string;
    links: string[];
}

export interface ContactItem {
    icon: IconType;
    text: string;
}

export interface SocialItem {
    icon: IconType;
    href: string;
}

export const footerSections: FooterSection[] = [
    {
        title: "Services",
        links: [
            "Bike and Rickshaw rental",
            "Guided Tours of Lucca",
            "Guided Bike Tour of Lucca",
            "Trip In The Tuscan Hills",
            "Transportation With Luxury Cars",
            "Wine Tours By Bus With Guide",
        ],
    },
    {
        title: "Home",
        links: ["Home", "About Us", "Tour Packages"],
    },
    {
        title: "Help",
        links: ["Terms of Use", "Privacy Policy"],
    },
];

export const contacts: ContactItem[] = [
    {
        icon: MdLocationOn,
        text: "Piazza Napoleone, Lucca, Tuscany",
    },
    {
        icon: MdPhone,
        text: "+39 346 368 5708",
    },
    {
        icon: MdEmail,
        text: "italiainlimo@gmail.com",
    },
];

export const socials: SocialItem[] = [
    {
        icon: FaTwitter,
        href: "#",
    },
    {
        icon: FaFacebookF,
        href: "#",
    },
    {
        icon: FaInstagram,
        href: "#",
    },
];