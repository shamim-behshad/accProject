import React from "react";

// images
import OnlineSeelPic from '../../Photos/Cards/onlineSell.png'

const Card = () => {
    return (
        <div className="max-w-xs text-center m-7 group"> {/* Add the 'group' class here */}
            <div className="relative"> {/* Wrap the image in a relative container */}
                <img
                    src={OnlineSeelPic}
                    alt="Card Top"
                    className="w-full h-auto rounded-2xl transition-shadow duration-300 ease-in-out group-hover:shadow-lg group-hover:shadow-blue-500" // Apply the shadow on hover
                />
            </div>
            <div>
                <h2 className="text-lg font-bold my-5">فروش آنلاین</h2>
                <p className="text-sm text-right text-gray-600 mb-4">
                    سرویس‌ها و افزونه‌های متنوع ویژه فروش آنلاین مانند افزونه اتصال
                    و افزونه‌های متنوع ویژه فروش آنلاین در فروشگاه اینترنتی به نرم افزار حسابداری
                </p>
                <a href="#more-info" className="text-blue-800 hover:text-blue-300 inline-flex items-center transition-colors">
                    <i className="fas fa-arrow-left mr-3 pt-1"></i>
                    <p>توضیحات بیشتر</p>
                </a>
            </div>
        </div>
    );
};

export default Card;
