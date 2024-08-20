import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white py-8 mt-32">
            <div className="container mx-auto flex justify-end">
                <div className="flex flex-col md:flex-row gap-60">
                    {/* First Column */}
                    <div className="flex flex-col items-end">
                        <p className="text-blue-500 text-xl font-bold mb-4">خدمات</p>
                        <p className="mb-2 cursor-pointer hover:underline">ارتقا نرم افزار</p>
                        <p className="mb-2 cursor-pointer hover:underline">تمدید پشتیبانی</p>
                        <p className="cursor-pointer hover:underline">سخت افزار ها</p>
                    </div>

                    {/* Second Column */}
                    <div className="flex flex-col items-end">
                        <p className="text-blue-500 text-xl font-bold mb-4">دسترسی سریع</p>
                        <p className="mb-2 cursor-pointer hover:underline">درباره ما</p>
                        <p className="mb-2 cursor-pointer hover:underline">تماس با ما</p>
                        <p className="cursor-pointer hover:underline">حسابداری شخصی</p>
                    </div>

                    {/* Third Column */}
                    <div className="flex flex-col items-end">
                        <div className="flex items-center mb-4">
                            <span className="text-2xl font-bold mr-2">جیب بان</span>
                            <img src="/path/to/logo.png" alt="Logo" className="w-16 h-16 bg-gray-500 rounded-full" />
                        </div>
                        <div className="flex items-center mb-2 mr-1">
                            <p className="mr-2">Phone Number</p>
                            <i className="fas fa-phone-alt"></i>
                        </div>
                        <div className="flex items-center mb-2 mr-1">
                            <p className="mr-2">Fax Number</p>
                            <i className="fas fa-fax"></i>
                        </div>
                        <div className="flex items-center mb-2 mr-1">
                            <p className="mr-2">Email Address</p>
                            <i className="fas fa-envelope"></i>
                        </div>
                        <div className="flex items-center mb-2 mr-1">
                            <p className="mr-2">Address</p>
                            <i className="fas fa-map-marker-alt"></i>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
