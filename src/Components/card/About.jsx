import React from "react";
import Card from "./Card";

const About = () => {
  return (
    <div className="mt-28 mb-8 container mx-auto px-4 sm:px-6 lg:px-8"> {/* Adjust container padding */}
      <p className="text-xl sm:text-xl md:text-2xl lg:text-3xl font-bold text-center">
        انتخابی هوشمندانه: نرم افزار حسابداری جیب بان
      </p>
      <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-500 text-center mt-4 sm:mt-6 lg:mt-8">
        با راه‌کارهای هوشمندجیب بان کسب‌وکار خود را در هر زمانی، از نزدیک یا
        دور، به‌شکل آفلاین یا آنلاین و به‌طور تخصصی مدیریت کنید
      </p>
      <div className="mt-8 sm:mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <Card />
        <Card />
        <Card />
        <Card />
      </div>
    </div>
  );
};

export default About;
