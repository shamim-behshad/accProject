import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/navigation';
import { Autoplay, Navigation } from 'swiper/modules';

// images
import newFeature from '../../Photos/Hero/newFeature.png';

const Hero = () => {
    return (
        <div className="mt-6 relative">
            <Swiper
                spaceBetween={10}
                slidesPerView={1}
                modules={[Autoplay, Navigation]}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                navigation={{
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                }}
                onSlideChange={() => console.log('slide change')}
                onSwiper={(swiper) => console.log(swiper)}
            >
                <SwiperSlide className='w-full h-80 md:h-[400px] lg:h-[500px] bg-red-400'>
                    <div className="container mx-auto flex flex-col md:flex-row justify-between items-center w-full h-80 md:h-[400px] lg:h-[500px]">
                        {/* Navigation buttons and image */}
                        <div className="w-full md:w-1/2 flex justify-center items-center relative">
                            {/* Previous Button */}
                            <div className="swiper-button-prev text-white absolute left-0 md:left-auto z-10"></div>

                            <img src={newFeature} alt="New Feature" className="w-[200px] h-[200px] md:w-[350px] md:h-[350px] mx-auto" />

                            {/* Next Button */}
                            <div className="swiper-button-next text-white absolute right-0 md:right-auto z-10"></div>
                        </div>

                        <div className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-end text-white gap-4 md:gap-8 mt-4 md:mt-0">
                            <p className="text-lg md:text-3xl lg:text-4xl font-bold mb-2 text-center md:text-right">آخرین تغییرات</p>
                            <p className="text-sm md:text-md lg:text-lg mb-4 text-center md:text-right">نسخه های جدید</p>
                            <button className="px-4 py-3 md:px-6 md:py-5 bg-blue-500 text-white text-sm md:text-xl font-bold rounded-lg md:rounded-2xl hover:bg-blue-600 w-[150px] md:w-[200px]">اطلاعات بیشتر</button>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide className='w-full h-80 md:h-[400px] lg:h-[500px] bg-red-400'>
                    <div className="container mx-auto flex flex-col md:flex-row justify-between items-center w-full h-80 md:h-[400px] lg:h-[500px]">
                        {/* Navigation buttons and image */}
                        <div className="w-full md:w-1/2 flex justify-center items-center relative">
                            {/* Previous Button */}
                            <div className="swiper-button-prev text-white absolute left-0 md:left-auto z-10"></div>

                            <img src={newFeature} alt="New Feature" className="w-[200px] h-[200px] md:w-[350px] md:h-[350px] mx-auto" />

                            {/* Next Button */}
                            <div className="swiper-button-next text-white absolute right-0 md:right-auto z-10"></div>
                        </div>

                        <div className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-end text-white gap-4 md:gap-8 mt-4 md:mt-0">
                            <p className="text-lg md:text-3xl lg:text-4xl font-bold mb-2 text-center md:text-right">آخرین تغییرات</p>
                            <p className="text-sm md:text-md lg:text-lg mb-4 text-center md:text-right">نسخه های جدید</p>
                            <button className="px-4 py-3 md:px-6 md:py-5 bg-blue-500 text-white text-sm md:text-xl font-bold rounded-lg md:rounded-2xl hover:bg-blue-600 w-[150px] md:w-[200px]">اطلاعات بیشتر</button>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide className='w-full h-80 md:h-[400px] lg:h-[500px] bg-red-400'>
                    <div className="container mx-auto flex flex-col md:flex-row justify-between items-center w-full h-80 md:h-[400px] lg:h-[500px]">
                        {/* Navigation buttons and image */}
                        <div className="w-full md:w-1/2 flex justify-center items-center relative">
                            {/* Previous Button */}
                            <div className="swiper-button-prev text-white absolute left-0 md:left-auto z-10"></div>

                            <img src={newFeature} alt="New Feature" className="w-[200px] h-[200px] md:w-[350px] md:h-[350px] mx-auto" />

                            {/* Next Button */}
                            <div className="swiper-button-next text-white absolute right-0 md:right-auto z-10"></div>
                        </div>

                        <div className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-end text-white gap-4 md:gap-8 mt-4 md:mt-0">
                            <p className="text-lg md:text-3xl lg:text-4xl font-bold mb-2 text-center md:text-right">آخرین تغییرات</p>
                            <p className="text-sm md:text-md lg:text-lg mb-4 text-center md:text-right">نسخه های جدید</p>
                            <button className="px-4 py-3 md:px-6 md:py-5 bg-blue-500 text-white text-sm md:text-xl font-bold rounded-lg md:rounded-2xl hover:bg-blue-600 w-[150px] md:w-[200px]">اطلاعات بیشتر</button>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide className='w-full h-80 md:h-[400px] lg:h-[500px] bg-red-400'>
                    <div className="container mx-auto flex flex-col md:flex-row justify-between items-center w-full h-80 md:h-[400px] lg:h-[500px]">
                        {/* Navigation buttons and image */}
                        <div className="w-full md:w-1/2 flex justify-center items-center relative">
                            {/* Previous Button */}
                            <div className="swiper-button-prev text-white absolute left-0 md:left-auto z-10"></div>

                            <img src={newFeature} alt="New Feature" className="w-[200px] h-[200px] md:w-[350px] md:h-[350px] mx-auto" />

                            {/* Next Button */}
                            <div className="swiper-button-next text-white absolute right-0 md:right-auto z-10"></div>
                        </div>

                        <div className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-end text-white gap-4 md:gap-8 mt-4 md:mt-0">
                            <p className="text-lg md:text-3xl lg:text-4xl font-bold mb-2 text-center md:text-right">آخرین تغییرات</p>
                            <p className="text-sm md:text-md lg:text-lg mb-4 text-center md:text-right">نسخه های جدید</p>
                            <button className="px-4 py-3 md:px-6 md:py-5 bg-blue-500 text-white text-sm md:text-xl font-bold rounded-lg md:rounded-2xl hover:bg-blue-600 w-[150px] md:w-[200px]">اطلاعات بیشتر</button>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    );
};

export default Hero;
