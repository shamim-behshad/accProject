import React from 'react';

const AccountingPage = () => {
  return (
    <div className="flex flex-col items-center p-8">

      <div className="flex items-center mb-8">
        <p className="text-2xl font-bold text-gray-800">حسابداری</p>
        <i className="fas fa-user fa-lg text-gray-700 ml-2"></i>

      </div>


      <div className="grid grid-cols-2 gap-4 w-full max-w-md">


        {/* Button 1 */}
        <div className="group bg-white p-6 rounded-lg shadow-md flex flex-col items-center cursor-pointer hover:bg-gray-100 transition">
          <i className="fas fa-book fa-2x text-green-500 mb-2 group-hover:animate-shake"></i>
          <p className="text-lg font-semibold text-gray-700">مشاهده حساب ها</p>
        </div>

        {/* Button 2 */}
        <div className="bg-white group p-6 rounded-lg shadow-md flex flex-col items-center cursor-pointer hover:bg-gray-100 transition">
          <i className="fas fa-plus-circle fa-2x text-blue-500 mb-2 group-hover:animate-shake"></i>
          <p className="text-lg font-semibold text-gray-700">ایجاد سند</p>
        </div>

        {/* Button 3 */}
        <div className="bg-white group p-6 rounded-lg shadow-md flex flex-col items-center cursor-pointer hover:bg-gray-100 transition">
          <i className="fas fa-receipt fa-2x text-red-500 mb-2 group-hover:animate-shake"></i>
          <p className="text-lg font-semibold text-gray-700">گزارش مالی</p>
        </div>

        {/* Button 4 */}
        <div className="bg-white group p-6 rounded-lg shadow-md flex flex-col items-center cursor-pointer hover:bg-gray-100 transition">
          <i className="fas fa-chart-line fa-2x text-purple-500 mb-2 group-hover:animate-shake"></i>
          <p className="text-lg font-semibold text-gray-700">تحلیل سود و زیان</p>
        </div>

        {/* Button 5 */}
        <div className="bg-white group p-6 rounded-lg shadow-md flex flex-col items-center cursor-pointer hover:bg-gray-100 transition">
          <i className="fas fa-hand-holding-usd fa-2x text-yellow-500 mb-2 group-hover:animate-shake"></i>
          <p className="text-lg font-semibold text-gray-700">مدیریت پرداخت</p>
        </div>

        {/* Button 6 */}
        <div className="bg-white group p-6 rounded-lg shadow-md flex flex-col items-center cursor-pointer hover:bg-gray-100 transition">
          <i className="fas fa-file-invoice-dollar fa-2x text-teal-500 mb-2 group-hover:animate-shake"></i>
          <p className="text-lg font-semibold text-gray-700">صدور فاکتور</p>
        </div>

        {/* Button 7 */}
        <div className="bg-white group p-6 rounded-lg shadow-md flex flex-col items-center cursor-pointer hover:bg-gray-100 transition">
          <i className="fas fa-coins fa-2x text-indigo-500 mb-2 group-hover:animate-shake"></i>
          <p className="text-lg font-semibold text-gray-700">کنترل هزینه‌ها</p>
        </div>

        {/* Button 8 */}
        <div className="bg-white group p-6 rounded-lg shadow-md flex flex-col items-center cursor-pointer hover:bg-gray-100 transition">
          <i className="fas fa-balance-scale fa-2x text-pink-500 mb-2 group-hover:animate-shake"></i>
          <p className="text-lg font-semibold text-gray-700">تعادل حساب‌ها</p>
        </div>
      </div>
    </div>
  );
};

export default AccountingPage;
