const PassRecovery = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8 dark:bg-gray-900">
            <div className="w-full max-w-md bg-gray-800 rounded-lg shadow-md p-6">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-200 mb-4 text-right">
                    بازیابی رمز ورود
                </h2>
                <form className="flex flex-col">
                    <p className="text-sm sm:text-base text-white mt-2 mb-4 text-right">
                        جهت بازیابی رمز عبور ایمیلی که با ان ثبت نام کرده اید را وارد کنید
                    </p>
                    <input
                        placeholder="ایمیل"
                        className="bg-gray-700 text-sm sm:text-base text-gray-200 border-0 rounded-md p-2 focus:bg-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150 text-right"
                        type="email"
                    />
                    <button
                        className="bg-gradient-to-r from-indigo-500 to-blue-500 text-sm sm:text-base text-white font-bold py-2 px-4 rounded-md mt-4 hover:bg-indigo-600 hover:to-blue-600 transition ease-in-out duration-150"
                        type="submit"
                    >
                        تبت
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PassRecovery;
