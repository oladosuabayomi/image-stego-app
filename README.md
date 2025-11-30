# Web-Based Image Steganography Tool

A secure, client-side image steganography application built with React 19 and Tailwind CSS. This tool allows you to hide secret text messages inside images (encoding) and retrieve them later (decoding) without the data ever leaving your browser.

## Features

-   **Client-Side Processing**: All image manipulation happens in your browser using the HTML5 Canvas API. No images or data are uploaded to any server.
-   **Secure**: Zero server-side storage means your secrets remain private.
-   **Instant Feedback**: Real-time encoding and decoding.
-   **Modern UI**: Clean, dark-mode interface built with Tailwind CSS.
-   **Drag & Drop**: Easy image uploading.
-   **Capacity Check**: Automatically calculates if your message fits in the selected image.

## Tech Stack

-   **Frontend**: React 19
-   **Build Tool**: Vite
-   **Styling**: Tailwind CSS v4
-   **Logic**: HTML5 Canvas API (CanvasRenderingContext2D) & Bitwise Operators

## Getting Started

### Prerequisites

-   Node.js (v18 or higher)
-   npm

### Installation

1.  Clone the repository:

    ```bash
    git clone <repository-url>
    cd image-steganography
    ```

2.  Install dependencies:

    ```bash
    npm install
    ```

3.  Start the development server:

    ```bash
    npm run dev
    ```

4.  Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal).

## Usage

### Encoding (Hiding a Message)

1.  Click on the **Encode** tab.
2.  Drag and drop an image or click to select one.
3.  Type your secret message in the text area.
4.  Click **Encode & Download Image**.
5.  The image with the hidden message will be downloaded as a PNG file.

### Decoding (Reading a Message)

1.  Click on the **Decode** tab.
2.  Upload the _encoded_ image (the PNG file you downloaded previously).
3.  Click **Decode Message**.
4.  The hidden message will appear in the text box below.

## How it Works (LSB Steganography)

This tool uses **Least Significant Bit (LSB)** steganography.

1.  **Encoding**: The tool converts your text message into binary (0s and 1s). It then iterates through the pixels of the image and replaces the last bit of the Red, Green, and Blue color channels with the bits of your message. This change is so subtle (e.g., changing a Red value from 200 to 201) that it is invisible to the human eye.
2.  **Decoding**: The tool reads the last bit of every pixel's color channel, reassembles the bits into bytes, and converts them back into text characters.

## Deployment

To deploy this application to a static host (like Vercel, Netlify, or GitHub Pages):

1.  Build the project:
    ```bash
    npm run build
    ```
2.  Upload the contents of the `dist` folder to your hosting provider.

## License

MIT
