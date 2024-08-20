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
        <div ref={cardRef} className="group flex flex-col items-center p-6">
            <div className="flex justify-center items-center bg-blue-500 text-white rounded-[40%] rounded-tl-2xl w-24 h-24 md:w-32 md:h-32 lg:w-34 lg:h-34">
                <i className={`${icon} text-6xl group-hover:animate-shake`}></i>
            </div>

            <div className="text-4xl font-bold mt-6">
                {displayCount}
            </div>
            <p className="text-gray-600 mt-6 text-2xl">{text}</p>
            <div className="w-10 h-1 bg-blue-500 mt-4"></div>
        </div>
    );
};

export default UserCard;
