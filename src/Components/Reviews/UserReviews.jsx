
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css'; 
import 'swiper/css/autoplay';
import 'swiper/css/pagination'; 
import { Autoplay, Pagination } from 'swiper/modules'; 


import UserReviewCard from './UserReviewCard';

const UserReviews = () => {
  return (
    <div className="container mx-auto mt-32">
      <p className="text-2xl text-right font-bold mb-12">نظرات کاربران جیب بان</p>
      <Swiper
        spaceBetween={20} 
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        breakpoints={{
          640: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3, 
          },
        }}
        className="mySwiper"
      >
        <SwiperSlide><UserReviewCard /></SwiperSlide>
        <SwiperSlide><UserReviewCard /></SwiperSlide>
        <SwiperSlide><UserReviewCard /></SwiperSlide>
        <SwiperSlide><UserReviewCard /></SwiperSlide>
      </Swiper>
    </div>
  );
};

export default UserReviews;
