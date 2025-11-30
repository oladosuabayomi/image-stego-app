import React, { useState } from "react";
import TabSwitcher from "./components/TabSwitcher";
import ImageUploader from "./components/ImageUploader";
import TextEditor from "./components/TextEditor";
import { encode, decode } from "./utils/steganography";

function App() {
    const [activeTab, setActiveTab] = useState("encode");
    const [image, setImage] = useState(null);
    const [message, setMessage] = useState("");
    const [decodedMessage, setDecodedMessage] = useState("");
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState("");
    const [resultImage, setResultImage] = useState(null);

    const handleImageSelect = (imgSrc) => {
        setImage(imgSrc);
        setError("");
        setDecodedMessage("");
        setResultImage(null);
    };

    const handleEncode = async () => {
        if (!image || !message) {
            setError("Please select an image and enter a message.");
            return;
        }
        setIsProcessing(true);
        setError("");
        setResultImage(null);
        try {
            const encodedImage = await encode(image, message);
            setResultImage(encodedImage);
            const link = document.createElement("a");
            link.href = encodedImage;
            link.download = "stego-image.png";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsProcessing(false);
        }
    };

    const handleDecode = async () => {
        if (!image) {
            setError("Please select an image to decode.");
            return;
        }
        setIsProcessing(true);
        setError("");
        setDecodedMessage("");
        try {
            const msg = await decode(image);
            setDecodedMessage(msg);
        } catch {
            setError("Failed to decode message. Is this a valid stego-image?");
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 p-8 font-sans">
            <div className="max-w-2xl mx-auto">
                <header className="text-center mb-12">
                    <h1 className="text-4xl font-bold mb-2 bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        Steganography Tool
                    </h1>
                    <p className="text-gray-400">
                        Hide secret messages inside images securely.
                    </p>
                </header>

                <TabSwitcher
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                />

                <div className="bg-gray-800/30 p-8 rounded-2xl backdrop-blur-sm border border-gray-700 shadow-xl">
                    <ImageUploader
                        onImageSelect={handleImageSelect}
                        selectedImage={image}
                    />

                    {error && (
                        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
                            {error}
                        </div>
                    )}

                    {activeTab === "encode" ? (
                        <>
                            <TextEditor
                                message={message}
                                setMessage={setMessage}
                            />
                            <button
                                onClick={handleEncode}
                                disabled={isProcessing || !image || !message}
                                className={`w-full py-3 rounded-lg font-semibold text-white transition-all ${
                                    isProcessing || !image || !message
                                        ? "bg-gray-700 cursor-not-allowed"
                                        : "bg-blue-600 hover:bg-blue-500 shadow-lg hover:shadow-blue-500/25"
                                }`}
                            >
                                {isProcessing
                                    ? "Encoding..."
                                    : "Encode & Download Image"}
                            </button>

                            {resultImage && (
                                <div className="mt-6 text-center animate-fade-in">
                                    <p className="text-green-400 mb-2">
                                        ✓ Image encoded successfully!
                                    </p>
                                    <a
                                        href={resultImage}
                                        download="stego-image.png"
                                        className="text-blue-400 hover:text-blue-300 underline"
                                    >
                                        Download again
                                    </a>
                                </div>
                            )}
                        </>
                    ) : (
                        <>
                            <button
                                onClick={handleDecode}
                                disabled={isProcessing || !image}
                                className={`w-full py-3 rounded-lg font-semibold text-white transition-all mb-6 ${
                                    isProcessing || !image
                                        ? "bg-gray-700 cursor-not-allowed"
                                        : "bg-purple-600 hover:bg-purple-500 shadow-lg hover:shadow-purple-500/25"
                                }`}
                            >
                                {isProcessing
                                    ? "Decoding..."
                                    : "Decode Message"}
                            </button>

                            <TextEditor
                                message={decodedMessage}
                                readOnly={true}
                                placeholder={
                                    decodedMessage
                                        ? "Decoded message will appear here..."
                                        : "No message decoded yet. Upload an image and click Decode."
                                }
                            />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default App;
