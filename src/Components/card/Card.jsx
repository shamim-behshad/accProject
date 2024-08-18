import React from "react";

// images
import OnlineSeelPic from '../../Photos/Cards/onlineSell.png';

const Card = () => {
    return (
        <div className="max-w-sm md:max-w-md lg:max-w-lg text-center group mx-auto"> {/* Adjust max-width for responsiveness */}
            <div className="relative"> {/* Wrap the image in a relative container */}
                <img
                    src={OnlineSeelPic}
                    alt="Card Top"
                    className="w-full h-auto rounded-2xl transition-shadow duration-300 ease-in-out group-hover:shadow-lg group-hover:shadow-blue-500"
                />
            </div>
            <div className="p-4"> {/* Add padding for better spacing */}
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold my-4">فروش آنلاین</h2> {/* Responsive font size */}
                <p className="text-xs sm:text-sm md:text-base text-right text-gray-600 mb-4">
                    سرویس‌ها و افزونه‌های متنوع ویژه فروش آنلاین مانند افزونه اتصال
                    و افزونه‌های متنوع ویژه فروش آنلاین در فروشگاه اینترنتی به نرم افزار حسابداری
                </p>
                <a 
                    href="#more-info" 
                    className="text-blue-800 hover:text-blue-300 inline-flex items-center transition-colors text-xs sm:text-sm md:text-base">
                    <i className="fas fa-arrow-left mr-2 sm:mr-3 pt-1"></i>
                    <p className="hidden sm:inline">توضیحات بیشتر</p> {/* Hide text on small screens */}
                </a>
            </div>
        </div>
    );
};

export default Card;
