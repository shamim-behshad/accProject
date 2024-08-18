import Card from "./Card";

const About = () => {
  return (
    <>
      <div className="mt-28 container mx-auto">
        <p className="text-2xl flex justify-center">انتخابی هوشمندانه: نرم افزار حسابداری جیب بان</p>
        <p className="text-gray-500 flex justify-center mt-8">
          با راه‌کارهای هوشمندجیب بان کسب‌وکار خود را در هر زمانی، از نزدیک یا
          دور، به‌شکل آفلاین یا آنلاین و به‌طور تخصصی مدیریت کنید
        </p>
        <div className="mt-16 flex justify-center">
          <Card />
          <Card />
          <Card />
          <Card />
        </div>
      </div>
    </>
  );
};


export default About;