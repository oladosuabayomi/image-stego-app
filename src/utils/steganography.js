// Helper to convert string to binary string
function textToBinary(text) {
    let binary = "";
    for (let i = 0; i < text.length; i++) {
        let bin = text.charCodeAt(i).toString(2);
        binary += "00000000".slice(bin.length) + bin;
    }
    return binary;
}

// Helper to convert binary string to text
function binaryToText(binary) {
    let text = "";
    for (let i = 0; i < binary.length; i += 8) {
        let byte = binary.slice(i, i + 8);
        text += String.fromCharCode(parseInt(byte, 2));
    }
    return text;
}

export const encode = (imageSrc, message) => {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "Anonymous";
        img.onload = () => {
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            const imageData = ctx.getImageData(
                0,
                0,
                canvas.width,
                canvas.height
            );
            const data = imageData.data;

            // Add a null terminator to the message to know when to stop decoding
            const fullMessage = message + "\0";
            const binaryMessage = textToBinary(fullMessage);

            // Capacity check: Total pixels * 3 channels (R, G, B)
            const maxBits = (data.length / 4) * 3;

            if (binaryMessage.length > maxBits) {
                reject(
                    new Error(
                        `Message is too long for this image. Max capacity: ${Math.floor(
                            maxBits / 8
                        )} characters.`
                    )
                );
                return;
            }

            let dataIndex = 0;
            for (let i = 0; i < binaryMessage.length; i++) {
                // We only modify the Red channel (index 0, 4, 8...) for simplicity
                // Or we can distribute across R, G, B. Let's stick to R for now or sequential.
                // Sequential: R, G, B, A(skip), R, G, B...
                // Actually, modifying Alpha is risky as browsers might mess with it.
                // Let's modify R, G, B sequentially.

                // Find the next valid channel (skip Alpha which is every 4th byte: 3, 7, 11...)
                while ((dataIndex + 1) % 4 === 0) {
                    dataIndex++;
                }

                const bit = parseInt(binaryMessage[i]);
                // Clear the LSB and add our bit
                data[dataIndex] = (data[dataIndex] & 254) | bit;
                dataIndex++;
            }

            ctx.putImageData(imageData, 0, 0);
            resolve(canvas.toDataURL("image/png"));
        };
        img.onerror = (e) => reject(e);
        img.src = imageSrc;
    });
};

export const decode = (imageSrc) => {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "Anonymous";
        img.onload = () => {
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            const imageData = ctx.getImageData(
                0,
                0,
                canvas.width,
                canvas.height
            );
            const data = imageData.data;

            let binaryMessage = "";
            let currentByte = "";

            let dataIndex = 0;

            // We need to read until we find the null terminator
            while (dataIndex < data.length) {
                // Skip Alpha
                if ((dataIndex + 1) % 4 === 0) {
                    dataIndex++;
                    continue;
                }

                const bit = data[dataIndex] & 1;
                currentByte += bit;

                if (currentByte.length === 8) {
                    const charCode = parseInt(currentByte, 2);
                    if (charCode === 0) {
                        // Null terminator found
                        break;
                    }
                    binaryMessage += currentByte;
                    currentByte = "";
                }
                dataIndex++;
            }

            resolve(binaryToText(binaryMessage));
        };
        img.onerror = (e) => reject(e);
        img.src = imageSrc;
    });
};
