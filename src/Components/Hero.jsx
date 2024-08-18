import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';

// images
import newFeature from '../Photos/Hero/newFeature.png'

const Hero = () => {
    return (
        <div className="mt-6">
            <Swiper
                spaceBetween={10}
                slidesPerView={1}
                modules={[Autoplay]}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                onSlideChange={() => console.log('slide change')}
                onSwiper={(swiper) => console.log(swiper)}
                className="w-full"
            >
                <SwiperSlide className="flex items-center justify-center h-80 md:h-[400px] lg:h-[500px]">
                    <div className="flex flex-col md:flex-row w-full h-full">
                        <div className="w-full md:w-1/2 bg-gray-800 flex justify-center items-center">
                            <img src={newFeature} alt="Slide 4" className="h-[200px] md:h-[300px] lg:h-[400px]" />
                        </div>
                        <div className="w-full md:w-1/2 p-8 md:p-16 lg:p-28 flex flex-col justify-center items-center md:items-end bg-gray-800 text-white gap-4 md:gap-8">
                            <p className="text-xl md:text-3xl lg:text-4xl font-bold mb-2">آخرین تغییرات</p>
                            <p className="text-sm md:text-md lg:text-lg mb-4">نسخه های جدید</p>
                            <button className="px-4 py-3 md:px-6 md:py-5 bg-blue-500 text-white text-sm md:text-xl font-bold rounded-lg md:rounded-2xl hover:bg-blue-600 w-[150px] md:w-[200px]">اطلاعات بیشتر</button>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide className="flex items-center justify-center h-80 md:h-[400px] lg:h-[500px]">
                    <div className="flex flex-col md:flex-row w-full h-full">
                        <div className="w-full md:w-1/2 bg-gray-800 flex justify-center items-center">
                            <img src={newFeature} alt="Slide 4" className="h-[200px] md:h-[300px] lg:h-[400px]" />
                        </div>
                        <div className="w-full md:w-1/2 p-8 md:p-16 lg:p-28 flex flex-col justify-center items-center md:items-end bg-gray-800 text-white gap-4 md:gap-8">
                            <p className="text-xl md:text-3xl lg:text-4xl font-bold mb-2">آخرین تغییرات</p>
                            <p className="text-sm md:text-md lg:text-lg mb-4">نسخه های جدید</p>
                            <button className="px-4 py-3 md:px-6 md:py-5 bg-blue-500 text-white text-sm md:text-xl font-bold rounded-lg md:rounded-2xl hover:bg-blue-600 w-[150px] md:w-[200px]">اطلاعات بیشتر</button>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide className="flex items-center justify-center h-80 md:h-[400px] lg:h-[500px]">
                    <div className="flex flex-col md:flex-row w-full h-full">
                        <div className="w-full md:w-1/2 bg-gray-800 flex justify-center items-center">
                            <img src={newFeature} alt="Slide 4" className="h-[200px] md:h-[300px] lg:h-[400px]" />
                        </div>
                        <div className="w-full md:w-1/2 p-8 md:p-16 lg:p-28 flex flex-col justify-center items-center md:items-end bg-gray-800 text-white gap-4 md:gap-8">
                            <p className="text-xl md:text-3xl lg:text-4xl font-bold mb-2">آخرین تغییرات</p>
                            <p className="text-sm md:text-md lg:text-lg mb-4">نسخه های جدید</p>
                            <button className="px-4 py-3 md:px-6 md:py-5 bg-blue-500 text-white text-sm md:text-xl font-bold rounded-lg md:rounded-2xl hover:bg-blue-600 w-[150px] md:w-[200px]">اطلاعات بیشتر</button>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide className="flex items-center justify-center h-80 md:h-[400px] lg:h-[500px]">
                    <div className="flex flex-col md:flex-row w-full h-full">
                        <div className="w-full md:w-1/2 bg-gray-800 flex justify-center items-center">
                            <img src={newFeature} alt="Slide 4" className="h-[200px] md:h-[300px] lg:h-[400px]" />
                        </div>
                        <div className="w-full md:w-1/2 p-8 md:p-16 lg:p-28 flex flex-col justify-center items-center md:items-end bg-gray-800 text-white gap-4 md:gap-8">
                            <p className="text-xl md:text-3xl lg:text-4xl font-bold mb-2">آخرین تغییرات</p>
                            <p className="text-sm md:text-md lg:text-lg mb-4">نسخه های جدید</p>
                            <button className="px-4 py-3 md:px-6 md:py-5 bg-blue-500 text-white text-sm md:text-xl font-bold rounded-lg md:rounded-2xl hover:bg-blue-600 w-[150px] md:w-[200px]">اطلاعات بیشتر</button>
                        </div>
                    </div>
                </SwiperSlide>

            </Swiper>

        </div>
    );
};

export default Hero;
