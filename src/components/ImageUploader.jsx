import React, { useState, useRef } from "react";

const ImageUploader = ({ onImageSelect, selectedImage }) => {
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef(null);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        processFile(file);
    };

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        processFile(file);
    };

    const processFile = (file) => {
        if (file && file.type.startsWith("image/")) {
            const reader = new FileReader();
            reader.onload = (e) => {
                onImageSelect(e.target.result);
            };
            reader.readAsDataURL(file);
        } else {
            alert("Please upload a valid image file.");
        }
    };

    return (
        <div className="mb-6">
            <div
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 cursor-pointer ${
                    isDragging
                        ? "border-blue-500 bg-blue-500/10"
                        : "border-gray-600 hover:border-gray-400 bg-gray-800/50"
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current.click()}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={handleFileSelect}
                />

                {selectedImage ? (
                    <div className="relative group">
                        <img
                            src={selectedImage}
                            alt="Preview"
                            className="max-h-64 mx-auto rounded-lg shadow-lg"
                        />
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                            <p className="text-white font-medium">
                                Click or Drop to Change Image
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="py-8">
                        <div className="text-4xl mb-4">🖼️</div>
                        <p className="text-lg font-medium text-gray-300 mb-2">
                            Drop your image here
                        </p>
                        <p className="text-sm text-gray-500">
                            or click to browse
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ImageUploader;
