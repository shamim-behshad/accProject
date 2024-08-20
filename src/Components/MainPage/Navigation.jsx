import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const goToLogin = () => {
        navigate('/login');
    };

    return (
        <nav className="container mx-auto flex flex-col md:flex-row mt-6 justify-between items-center">
            <div className="hidden md:block">
                <button onClick={goToLogin} className="bg-primary text-white px-8 py-4 rounded-xl">
                    مجموعه جیب بان
                </button>
            </div>
            <div className="md:ml-auto flex flex-row-reverse md:flex-row gap-4 md:gap-12 items-center w-full md:w-auto justify-between">
                <div className="hidden md:flex flex-col md:flex-row gap-4 md:gap-8 text-center md:text-left">
                    <p className="hover:text-gray-700 cursor-pointer">خدمات</p>
                    <p className="hover:text-gray-700 cursor-pointer">درباره ما</p>
                    <p className="hover:text-gray-700 cursor-pointer">تماس با ما</p>
                    <p className="hover:text-gray-700 cursor-pointer">محصولات</p>
                </div>
                <div className="flex items-center gap-2">
                    <p className="text-2xl hidden md:block">جیب بان</p>
                    <img src="" alt="" className="bg-gray-500 w-10 h-10 rounded-full"/>
                </div>
                <button onClick={toggleMenu} className="md:hidden text-white bg-primary p-3 rounded">
                    ☰
                </button>
            </div>

            {/* Mobile menu */}
            <div className={`flex flex-col items-center mt-4 md:hidden w-full ${isOpen ? "block" : "hidden"}`}>
                <button onClick={goToLogin} className="bg-primary text-white px-8 py-4 rounded-xl mb-4">
                    مجموعه جیب بان
                </button>
                <div className="flex flex-col gap-4 text-center">
                    <p>خدمات</p>
                    <p>درباره ما</p>
                    <p>تماس با ما</p>
                    <p>محصولات</p>
                </div>
            </div>
        </nav>
    );
}

export default Navigation;
