'use client'

import Image from 'next/image';
import { X } from 'lucide-react';

import googleIcon from '../../assets/google.svg';

interface AuthBoxProps {
    mode: 'login' | 'register';
    closeBox: () => void;
    changeMode: (mode: 'login' | 'register') => void;
}

const registerFields = [
    { label: 'Name and Surname', type: 'text', placeholder: 'Enter your name and surname' },
    { label: 'Email Address', type: 'email', placeholder: 'Enter your email address' },
    { label: 'Password', type: 'password', placeholder: 'Enter your password' },
];

const loginFields = [
    { label: 'Email Address', type: 'email', placeholder: 'Enter your email address' },
    { label: 'Password', type: 'password', placeholder: 'Enter your password' },
];

export default function AuthBox({ mode, closeBox, changeMode }: AuthBoxProps) {

    const isRegister = mode === 'register';
    const fields = isRegister ? registerFields : loginFields;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-100" onClick={closeBox}>

            <div className="bg-white rounded-3xl py-10 px-14.75 w-[90%] max-w-md relative" onClick={(e) => e.stopPropagation()}>

                <div className="flex justify-between items-center mb-5">
                    <h2 className="text-[32px] font-bold text-black"> {isRegister ? 'Create Account' : 'Login'}  </h2>
                    <button onClick={closeBox} className="text-gray-500 hover:text-black">
                        <X size={24}/>
                    </button>
                </div>
                <div className="flex flex-col">
                    {fields.map((field) => (
                        <div key={field.label}>
                            <label className="text-lg text-black font-semibold block mb-2.5">
                                {field.label}
                            </label>
                            <input type={field.type} placeholder={field.placeholder} className="border border-[#33333333] py-3.5 px-6 w-full mb-5 rounded-lg outline-none"/>
                        </div>
                    ))}

                    {isRegister && (
                        <label className="flex items-center gap-2 text-sm text-gray-600 mb-5">
                            <input type="checkbox" className="accent-[#FA8B02]"/> I agree with
                            <span className="text-[#FA8B02]">Terms</span> and
                            <span className="text-[#FA8B02]">Privacy</span>
                        </label>
                    )}
                    {!isRegister && (
                        <p className="text-end text-[#33333399] text-sm mb-6"> Forgot your password?  </p>)}
                    <button className="bg-[#FA8B02] text-white py-2.5 rounded-full w-full mb-2 text-xl font-semibold">
                        {isRegister ? 'Sign Up' : 'Sign In'}
                    </button>

                    <div className="text-center text-gray-500 mb-2">  or</div>
                    <button className="flex items-center justify-center gap-2 border border-[#33333333] rounded-full py-2.5 w-full mb-5 hover:bg-gray-50">
                        <Image src={googleIcon} alt="Google" className="w-6 h-6"/>
                        {isRegister ? 'Sign Up with Google' : 'Login with Google'}
                    </button>
                    <p className="text-center text-base">
                        {isRegister ? 'Already have an account?' : "Don't have an account?"}
                        <span onClick={() => changeMode(isRegister ? 'login' : 'register')} className="text-[#FA8B02] cursor-pointer ml-1">
                            {isRegister ? 'Log In' : 'Sign Up'}
                        </span>
                    </p>
                </div>
            </div>

        </div>
    );
}