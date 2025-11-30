import React from "react";

const TabSwitcher = ({ activeTab, setActiveTab }) => {
    return (
        <div className="flex justify-center mb-8">
            <div className="bg-gray-800 p-1 rounded-lg inline-flex">
                <button
                    className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                        activeTab === "encode"
                            ? "bg-blue-600 text-white shadow-lg"
                            : "text-gray-400 hover:text-white"
                    }`}
                    onClick={() => setActiveTab("encode")}
                >
                    Encode
                </button>
                <button
                    className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                        activeTab === "decode"
                            ? "bg-purple-600 text-white shadow-lg"
                            : "text-gray-400 hover:text-white"
                    }`}
                    onClick={() => setActiveTab("decode")}
                >
                    Decode
                </button>
            </div>
        </div>
    );
};

export default TabSwitcher;
