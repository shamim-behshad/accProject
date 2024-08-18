import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';

const Hero = () => {
  return (
    <div className="container mx-auto">
      <Swiper
        spaceBetween={50}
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
        <SwiperSlide className="flex items-center justify-center h-64">
          <div className="flex w-full h-full">
            {/* Left side: Big picture */}
            <div className="w-1/2 h-full bg-gray-300">
              <img src="https://via.placeholder.com/800x600" alt="Slide 1" className="object-cover h-full w-full" />
            </div>
            
            {/* Right side: Text block */}
            <div className="w-1/2 p-8 flex flex-col justify-center bg-gray-800 text-white">
              <p className="text-2xl font-bold mb-2">Heading</p>
              <p className="text-lg mb-4">Subheading text goes here.</p>
              <button className="px-6 py-2 bg-blue-500 text-white font-bold rounded hover:bg-blue-600">Big Button</button>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className="flex items-center justify-center h-64">
          <div className="flex w-full h-full">
            <div className="w-1/2 h-full bg-gray-300">
              <img src="https://via.placeholder.com/800x600" alt="Slide 2" className="object-cover h-full w-full" />
            </div>
            <div className="w-1/2 p-8 flex flex-col justify-center bg-gray-800 text-white">
              <p className="text-2xl font-bold mb-2">Heading</p>
              <p className="text-lg mb-4">Subheading text goes here.</p>
              <button className="px-6 py-2 bg-blue-500 text-white font-bold rounded hover:bg-blue-600">Big Button</button>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className="flex items-center justify-center h-64">
          <div className="flex w-full h-full">
            <div className="w-1/2 h-full bg-gray-300">
              <img src="https://via.placeholder.com/800x600" alt="Slide 3" className="object-cover h-full w-full" />
            </div>
            <div className="w-1/2 p-8 flex flex-col justify-center bg-gray-800 text-white">
              <p className="text-2xl font-bold mb-2">Heading</p>
              <p className="text-lg mb-4">Subheading text goes here.</p>
              <button className="px-6 py-2 bg-blue-500 text-white font-bold rounded hover:bg-blue-600">Big Button</button>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className="flex items-center justify-center h-64">
          <div className="flex w-full h-full">
            <div className="w-1/2 h-full bg-gray-300">
              <img src="https://via.placeholder.com/800x600" alt="Slide 4" className="object-cover h-full w-full" />
            </div>
            <div className="w-1/2 p-8 flex flex-col justify-center bg-gray-800 text-white">
              <p className="text-2xl font-bold mb-2">Heading</p>
              <p className="text-lg mb-4">Subheading text goes here.</p>
              <button className="px-6 py-2 bg-blue-500 text-white font-bold rounded hover:bg-blue-600">Big Button</button>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Hero;
