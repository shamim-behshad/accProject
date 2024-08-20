// Import necessary modules from Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css'; // Import Swiper base styles
import 'swiper/css/autoplay'; // Import Swiper Autoplay styles
import 'swiper/css/pagination'; // Import Swiper Pagination styles
import { Autoplay, Pagination } from 'swiper/modules'; // Import Swiper modules

// Import your UserReviewCard component
import UserReviewCard from './UserReviewCard'; // Adjust the import path as needed

const UserReviews = () => {
  return (
    <div className="container mx-auto mt-8">
      <p className="text-2xl text-right font-bold mb-4">نظرات کاربران جیب بان</p>
      <Swiper
        spaceBetween={20} // Space between slides
        modules={[Autoplay, Pagination]} // Include only Autoplay and Pagination modules
        autoplay={{ delay: 3000, disableOnInteraction: false }} // Auto slide every 3 seconds
        pagination={{ clickable: true }} // Enable pagination dots
        breakpoints={{
          640: {
            slidesPerView: 1, // Show 1 slide per view on screens 640px and smaller
          },
          768: {
            slidesPerView: 2, // Show 2 slides per view on screens 768px and larger
          },
          1024: {
            slidesPerView: 3, // Show 3 slides per view on screens 1024px and larger
          },
        }} // Define breakpoints for responsiveness
        className="mySwiper" // Custom class for additional styling if needed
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
