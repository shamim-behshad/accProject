import React from 'react';

const AccountingVoucher = () => {
    return (
        <div className="container mx-auto flex p-4 border border-gray-300 rounded-lg bg-white shadow-md justify-between">
            {/* Left Side: Buttons */}
            <div className="flex flex-col items-start space-y-2">
                <button
                    className="flex items-center p-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                    aria-label="Delete"
                >
                    <i className="fas fa-trash-alt h-5 w-5"></i>
                    <span className="sr-only">Delete</span>
                </button>
                <button
                    className="flex items-center p-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                    aria-label="Save"
                >
                    <i className="fas fa-save h-5 w-5"></i>
                    <span className="sr-only">Save</span>
                </button>
            </div>

            {/* Right Side: Information Display */}
            <div className="flex flex-col justify-center">
                <div className="flex items-center justify-end mb-2">
                    <p className="text-gray-700">1</p>
                    <p className="ml-2 font-medium">:شماره سند</p>
                </div>
                <div className="flex items-center justify-end">
                    <input
                        type="date"
                        className="border border-gray-300 rounded p-1"
                        aria-label="Date"
                    />
                    <p className="ml-2 font-medium">:تاریخ</p>
                </div>
            </div>
        </div>
    );
};

export default AccountingVoucher;
