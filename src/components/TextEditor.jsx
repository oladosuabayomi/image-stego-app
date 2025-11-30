import React from "react";

const TextEditor = ({
    message,
    setMessage,
    placeholder = "Enter your secret message here...",
    readOnly = false,
}) => {
    return (
        <div className="mb-6">
            <label className="block text-sm font-medium text-gray-400 mb-2">
                {readOnly ? "Decoded Message" : "Secret Message"}
            </label>
            <textarea
                value={message}
                onChange={(e) => setMessage && setMessage(e.target.value)}
                placeholder={placeholder}
                readOnly={readOnly}
                className={`w-full h-32 bg-gray-800 border border-gray-700 rounded-lg p-4 text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none transition-all ${
                    readOnly ? "opacity-75 cursor-not-allowed" : ""
                }`}
            />
        </div>
    );
};

export default TextEditor;
