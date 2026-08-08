'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { usePathname } from 'next/navigation';
import logo from '../../assets/logo.svg';
import AuthBox from '../AuthBox/AuthBox';

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [modalType, setModalType] = useState<null | 'login' | 'signup'>(null);
    const pathname = usePathname();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Tour Packages', path: '/tour-packages' },
        { name: 'Contact Us', path: '/contact' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <header className={` fixed top-0 left-0 z-50 w-full flex justify-between items-center px-6 2xl:px-62.5 text-white  ${scrolled ? 'bg-black/80 py-2 shadow-lg rounded-b-xl' : 'bg-[#FFFFFF33] backdrop-blur-md py-3 2xl:py-5'}`}>
                <Image src={logo} alt="logo" width={scrolled ? 100 : 133} height={130} className="w-20 lg:w-33.25 " />

                <nav className="hidden lg:flex gap-10 text-[20px]">
                    {navLinks.map((item) => (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={` relative after:absolute after:left-0 after:-bottom-2 after:h-0.5 after:bg-[#FA8B02] after:transition-all after:duration-300
                                        ${pathname === item.path ? 'after:w-full' : 'after:w-0'}`}>
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <div className="hidden lg:flex items-center gap-3">
                    <button className="flex items-center gap-2.5 text-[16px]">
                        Eng
                        <ChevronDown size={16} />
                    </button>

                    <button onClick={() => setModalType('login')} className='text-[20px]'>
                        Login
                    </button>

                    <button onClick={() => setModalType('signup')} className="bg-[#FA8B02] rounded-full w-32.5 xl:w-42 text-[20px] py-2.5">
                        Sign Up
                    </button>
                </div>

                <button onClick={() => setMenuOpen(true)} className="lg:hidden text-black">
                    <Menu size={30} color='white' />
                </button>
            </header>


            <div className={`fixed top-0 right-0 w-full h-full bg-white z-60 transition-transform duration-300 ${menuOpen ? 'translate-x-0' : 'translate-x-full'} lg:hidden flex flex-col items-center pt-28`}>

                <button onClick={() => setMenuOpen(false)} className="absolute top-14 right-6 text-black">
                    <X size={30} />
                </button>

                <ul className="flex flex-col items-center gap-6 text-lg font-semibold text-black">
                    <li>
                        <Link href="/" onClick={() => setMenuOpen(false)}>
                            Home
                        </Link>
                    </li>

                    <li>
                        <Link href="/about" onClick={() => setMenuOpen(false)}>
                            About Us
                        </Link>
                    </li>

                    <li>Tour Packages</li>
                    <li>Contact Us</li>
                </ul>

                <div className="mt-10 flex flex-col gap-4 w-full px-6">

                    <button onClick={() => {
                        setMenuOpen(false);
                        setModalType('login');
                    }} className="border border-[#FA8B02] text-[#FA8B02] rounded-full py-2">
                        Login
                    </button>
                    <button onClick={() => {
                        setMenuOpen(false);
                        setModalType('signup');
                    }} className="bg-[#FA8B02] text-white rounded-full py-2">
                        Sign Up
                    </button>
                </div>
            </div>

            {menuOpen && (
                <div onClick={() => setMenuOpen(false)} className="fixed inset-0 bg-black/50 z-50 lg:hidden" />
            )}

            {modalType && (
                <AuthBox
                    mode={modalType === 'signup' ? 'register' : 'login'}
                    changeMode={(mode) => setModalType(mode === 'register' ? 'signup' : 'login')}
                    closeBox={() => setModalType(null)}
                />
            )}

        </>
    );
}