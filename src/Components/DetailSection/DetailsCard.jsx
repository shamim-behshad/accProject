import React, { useEffect, useState, useRef } from "react";

const UserCard = ({ count = 0, icon = "far fa-user", text = "تعداد کاربر" }) => {
    const [displayCount, setDisplayCount] = useState(0);
    const [inView, setInView] = useState(false);
    const cardRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.unobserve(entry.target); // Stop observing after it is in view
                }
            },
            { threshold: 0.1 } // Trigger when at least 10% of the element is in view
        );

        if (cardRef.current) {
            observer.observe(cardRef.current);
        }

        return () => {
            if (cardRef.current) {
                observer.unobserve(cardRef.current);
            }
        };
    }, []);

    useEffect(() => {
        if (inView) {
            let start = 0;
            const end = count;
            const duration = 1000;
            const incrementTime = Math.abs(Math.floor(duration / end));

            const timer = setInterval(() => {
                start += 1;
                setDisplayCount(start);
                if (start === end) clearInterval(timer);
            }, incrementTime);

            return () => clearInterval(timer);
        }
    }, [inView, count]);

    return (
        <div ref={cardRef} className="group flex flex-col items-center p-4 md:p-6 lg:p-8">
        <div className="flex justify-center items-center bg-blue-500 text-white rounded-[40%] rounded-tl-2xl w-20 h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 xl:w-36 xl:h-36">
            <i className={`${icon} text-3xl md:text-4xl lg:text-5xl xl:text-6xl group-hover:animate-shake`}></i>
        </div>
    
        <div className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mt-4 md:mt-6 lg:mt-8">
            {displayCount}
        </div>
        <p className="text-sm md:text-base lg:text-lg xl:text-xl text-gray-600 mt-2 md:mt-4 lg:mt-6">
            {text}
        </p>
        <div className="w-8 h-1 bg-blue-500 mt-2 md:mt-4 lg:mt-6 lg:w-10"></div>
    </div>
    

    
    );
};

export default UserCard;
