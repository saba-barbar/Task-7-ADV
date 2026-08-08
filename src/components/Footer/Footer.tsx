import Image from "next/image";
import logo from "../../assets/logo.svg";

import {
    footerSections,
    contacts,
    socials,
} from "@/data/footerData";

export default function Footer() {
    return (
        <footer className="bg-[#333333] mt-40 text-white w-full px-[5.12%] lg:px-[13.02%]">
            <div className="py-12">
                <div className="mb-8">
                    <Image src={logo} alt="Logo" className="w-auto h-auto" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] gap-8.25 border-t border-gray-600 pt-8 text-center md:text-left justify-items-center md:justify-items-start">

                    {/* Sections */}
                    {footerSections.map((section) => (
                        <div key={section.title} className="min-w-0 w-full">
                            <h3 className="font-extrabold text-xl mb-3">{section.title}</h3>

                            <ul className="flex flex-col gap-2.5">
                                {section.links.map((link) => (
                                    <li key={link} className="font-semibold text-lg text-gray-300 cursor-pointer wrap-break-word">
                                        {link}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Contacts */}
                    <div className="min-w-0 w-full">
                        <h3 className="font-extrabold text-xl mb-3">
                            Contacts
                        </h3>

                        <ul className="space-y-4 flex flex-col items-center md:items-start">
                            {contacts.map(({ icon: Icon, text }) => (
                                <li key={text} className="flex items-center gap-3 text-gray-300 min-w-0 max-w-full">
                                    <Icon className="text-orange-500 w-6 h-6 shrink-0" />
                                    <span className="min-w-0 wrap-break-word">{text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social */}
                    <div className="min-w-0 w-full">
                        <h3 className="font-extrabold text-xl mb-3">
                            Social Media
                        </h3>

                        <div className="flex justify-center md:justify-start gap-4">
                            {socials.map(({ icon: Icon, href }, index) => (
                                <a key={index} href={href} className="bg-orange-500 w-12.5 h-12.5 rounded-full flex items-center justify-center shrink-0">
                                    <Icon className="text-[#333333] text-2xl" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-600 mt-8 pt-4 text-center text-sm text-gray-400">
                    Copyright © 2022. All rights reserved.
                </div>

            </div>
        </footer>
    );
}