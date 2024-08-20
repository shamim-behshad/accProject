import { useNavigate } from "react-router-dom";

const SignUp = () => {  

  const navigate = useNavigate();

  const goToLogin = () => {
    navigate('/login');
  };


  return (
    <div class="flex flex-col items-center justify-center h-screen dark">
      <div class="w-full max-w-md bg-gray-800 rounded-lg shadow-md p-6">
        <h2 class="text-2xl font-bold text-gray-200 mb-4 text-right">ثبت نام</h2>
        <form class="flex flex-col">
          <div class="flex space-x-4 mb-4 text-right">
            <input
              placeholder="نام خانوادگی"
              class="bg-gray-700 text-gray-200 border-0 rounded-md p-2 w-1/2 focus:bg-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150 text-right"
              type="text"
            />
            <input
              placeholder="نام"
              class="bg-gray-700 text-gray-200 border-0 rounded-md p-2 w-1/2 focus:bg-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150 text-right"
              type="text"
            />
          </div>
          <input
            placeholder="ایمیل"
            class="bg-gray-700 text-gray-200 border-0 rounded-md p-2 mb-4 focus:bg-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150 text-right"
            type="email"
          />
          <input
            placeholder="تایید ایمیل"
            class="bg-gray-700 text-gray-200 border-0 rounded-md p-2 mb-4 focus:bg-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150 text-right"
            type="email"
          />
          <input
            placeholder="رمز"
            class="bg-gray-700 text-gray-200 border-0 rounded-md p-2 mb-4 focus:bg-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150 text-right"
            type="password"
          />
          <input
            placeholder="تایید رمز"
            class="bg-gray-700 text-gray-200 border-0 rounded-md p-2 mb-4 focus:bg-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150 text-right"
            type="password"
          />
          <label class="text-sm mb-2 text-gray-200 cursor-pointer text-right" for="gender">
            جنسیت
          </label>
          <select
            class="bg-gray-700 text-gray-200 border-0 rounded-md p-2 mb-4 focus:bg-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150 text-right"
            id="gender"
          >
            <option value="male">مرد</option>
            <option value="female">زن</option>
          </select>
          <label class="text-sm mb-2 text-gray-200 cursor-pointer text-right" for="age">
            سن
          </label>
          <input
            class="bg-gray-700 text-gray-200 border-0 rounded-md p-2 text-right"
            id="age"
            type="date"
          />
          <p class="text-white mt-4 text-right">
            قبلا ثبت نام کرده اید؟
            <a class="text-sm text-blue-500 -200 hover:underline mt-4 mr-2" href="#" onClick={goToLogin}>
              ورود
            </a>
          </p>
          <button
            class="bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-bold py-2 px-4 rounded-md mt-4 hover:bg-indigo-600 hover:to-blue-600 transition ease-in-out duration-150"
            type="submit"
          >
            ثبت نام
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
