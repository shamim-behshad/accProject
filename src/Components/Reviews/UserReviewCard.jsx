import React from 'react';

const UserReviewCard = () => {
  return (
    <div className="relative max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto bg-white shadow-md rounded-lg p-4 border">
      {/* Icon */}
      <i className="fa-solid fa-message absolute -top- -right-3 text-gray-600 text-3xl sm:text-4xl md:text-5xl animate-zoomInOut"></i>

      {/* Circle Picture */}
      <div className="flex justify-center mt-4">
        <img
          src="https://via.placeholder.com/100" // Replace with your image URL
          alt="User"
          className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 object-cover rounded-full border-4 border-gray-200"
        />
      </div>
      
      {/* User Review */}
      <div className="mt-4">
        <p className="text-gray-700 text-sm sm:text-base md:text-lg text-right">
          این یک متن آزمایشی است که برای بررسی نحوه نمایش متن فارسی در طراحی استفاده می‌شود. متن آزمایشی با هدف ارزیابی طراحی و چیدمان در صفحه نمایش داده می‌شود. در اینجا، 20 کلمه از متن آزمایشی آورده شده است.
        </p>
      </div>
    </div>
  );
};

export default UserReviewCard;
