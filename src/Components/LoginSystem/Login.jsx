import { useNavigate } from "react-router-dom";


const Login = () => {

  const navigate = useNavigate();

  const goToSignUp = () => {
    navigate('/signup');
  };

  const goToPassRes = () => {
    navigate('/passReset');
  };

  return (
    <div class="flex flex-col items-center justify-center h-screen dark">
      <div class="w-full max-w-md bg-gray-800 rounded-lg shadow-md p-6">
        <h2 class="text-2xl font-bold text-gray-200 mb-4 text-right">ورود</h2>
        <form class="flex flex-col">
          <input
            placeholder="ایمیل"
            class="bg-gray-700 text-gray-200 border-0 rounded-md p-2 mb-4 focus:bg-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150 text-right"
            type="email"
          />
          <input
            placeholder="رمز ورود"
            class="bg-gray-700 text-gray-200 border-0 rounded-md p-2 mb-4 focus:bg-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150 text-right"
            type="password"
          />

          <p class="text-white mt-4 flex justify-between">
            <span>
              <a class="text-sm text-blue-500 hover:underline" href="#" onClick={goToPassRes}>
                بازیابی رمز
              </a>
            </span>
            <span>حساب کاربری ندارید؟
              <a class="text-sm text-blue-500 hover:underline mr-2" href="#" onClick={goToSignUp} >
                ثبت نام
              </a>
            </span>
          </p>


          <button
            class="bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-bold py-2 px-4 rounded-md mt-4 hover:bg-indigo-600 hover:to-blue-600 transition ease-in-out duration-150"
            type="submit"
          >
            ورود
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
