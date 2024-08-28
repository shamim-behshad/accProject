import React, { useState } from 'react';

const AccountingVoucher = () => {
    const [rows, setRows] = useState([]);
    const [selectedRowId, setSelectedRowId] = useState(null);

    // Function to add a new row
    const addRow = () => {
        setRows([...rows, { id: rows.length + 1, account: '', description: '', debit: '', credit: '' }]);
    };

    // Function to handle changes in the input fields
    const handleChange = (index, field, value) => {
        const updatedRows = rows.map((row, i) => {
            if (i === index) {
                // Ensure only one of debit or credit is filled
                if (field === 'debit') {
                    return { ...row, debit: value, credit: value ? '' : row.credit };
                } else if (field === 'credit') {
                    return { ...row, credit: value, debit: value ? '' : row.debit };
                } else {
                    return { ...row, [field]: value };
                }
            }
            return row;
        });
        setRows(updatedRows);
    };

    // Function to handle row selection
    const toggleRowSelection = (id) => {
        setSelectedRowId((prevSelectedRowId) => (prevSelectedRowId === id ? null : id));
    };

    // Function to handle deletion of the selected row
    const handleDeleteSelectedRow = () => {
        if (selectedRowId !== null) {
            const updatedRows = rows.filter(row => row.id !== selectedRowId);
            setRows(updatedRows);
            setSelectedRowId(null);
        }
    };

    return (
        <>
            <div className="container mx-auto flex p-4 border border-gray-300 rounded-lg bg-white shadow-md justify-between">
                {/* Left Side: Buttons */}
                <div className="flex flex-col items-start space-y-2">
                    <button
                        className="flex items-center p-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                        aria-label="Delete Selected Row"
                        onClick={handleDeleteSelectedRow}
                    >
                        <i className="fas fa-trash-alt h-5 w-5"></i>
                        <span className="sr-only">Delete Selected Row</span>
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
                            tabIndex="1"
                        />
                        <p className="ml-2 font-medium">:تاریخ</p>
                    </div>
                </div>
            </div>
            <div className="container mx-auto flex flex-col p-4 border border-gray-300 rounded-lg bg-white shadow-md">
                {/* New Section */}
                <div className="flex flex-col">
                    {/* Add/Remove Buttons */}
                    <div className="flex flex-row items-start justify-end gap-1">
                        <button
                            className="p-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
                            aria-label="Remove Selected Row"
                            onClick={handleDeleteSelectedRow}
                        >
                            <i className="fas fa-minus h-5 w-5"></i>
                            <span className="sr-only">Remove Selected Row</span>
                        </button>
                        <button
                            className="p-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors mb-2"
                            onClick={addRow}
                            aria-label="Add Row"
                        >
                            <i className="fas fa-plus h-5 w-5"></i>
                            <span className="sr-only">Add Row</span>
                        </button>
                    </div>

                    {/* Table for Rows */}
                    <div className="overflow-x-auto">
                        <table className="min-w-full border border-gray-300">
                            <thead>
                                <tr className="bg-gray-100 border-b">
                                    <th className="px-4 py-2 text-center">بستانکار</th>
                                    <th className="px-4 py-2 text-center">بدهکار</th>
                                    <th className="px-4 py-2 text-center">شرح</th>
                                    <th className="px-4 py-2 text-center">حساب</th>
                                    <th className="px-4 py-2 text-center">ردیف</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((row, index) => (
                                    <tr
                                        key={index}
                                        className={`border-b cursor-pointer ${selectedRowId === row.id ? 'bg-blue-100' : ''}`}
                                        onClick={() => toggleRowSelection(row.id)}
                                    >
                                        <td className="px-4 py-2">
                                            <input
                                                type="number"
                                                value={row.debit}
                                                onChange={(e) => handleChange(index, 'debit', e.target.value)}
                                                className="border border-gray-300 rounded p-1 w-full text-right"
                                                tabIndex={index * 4 + 4}
                                                disabled={!!row.credit} // Disable if credit is filled
                                            />
                                        </td>
                                        <td className="px-4 py-2">
                                            <input
                                                type="number"
                                                value={row.credit}
                                                onChange={(e) => handleChange(index, 'credit', e.target.value)}
                                                className="border border-gray-300 rounded p-1 w-full text-right"
                                                tabIndex={index * 4 + 3}
                                                disabled={!!row.debit} // Disable if debit is filled
                                            />
                                        </td>
                                        <td className="px-4 py-2">
                                            <input
                                                type="text"
                                                value={row.account}
                                                onChange={(e) => handleChange(index, 'account', e.target.value)}
                                                className="border border-gray-300 rounded p-1 w-full text-right"
                                                tabIndex={index * 4 + 2}
                                            />
                                        </td>
                                        <td className="px-4 py-2">
                                            <input
                                                type="text"
                                                value={row.description}
                                                onChange={(e) => handleChange(index, 'description', e.target.value)}
                                                className="border border-gray-300 rounded p-1 w-full text-right"
                                                tabIndex={index * 4 + 1}
                                            />
                                        </td>
                                        <td className="px-4 py-2 text-center">{row.id}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AccountingVoucher;
