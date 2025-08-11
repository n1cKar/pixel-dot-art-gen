'use client';

import { useEffect, useRef } from 'react';

interface Props {
  imageFile: File | null;
  mode: 'pixel' | 'dot';
  pixelSize: number;
  dotSize: number;
}

export default function CanvasProcessor({ imageFile, mode, pixelSize, dotSize }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!imageFile) return;

    const img = new Image();
    img.src = URL.createObjectURL(imageFile);
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = img.width;
      canvas.height = img.height;

      if (mode === 'pixel') {
        const tempCanvas = document.createElement('canvas');
        const tCtx = tempCanvas.getContext('2d');
        if (!tCtx) return;
        tempCanvas.width = img.width / pixelSize;
        tempCanvas.height = img.height / pixelSize;
        tCtx.imageSmoothingEnabled = false;
        tCtx.drawImage(img, 0, 0, tempCanvas.width, tempCanvas.height);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(tempCanvas, 0, 0, tempCanvas.width, tempCanvas.height, 0, 0, canvas.width, canvas.height);
      } else if (mode === 'dot') {
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let y = 0; y < canvas.height; y += dotSize) {
          for (let x = 0; x < canvas.width; x += dotSize) {
            const index = (y * canvas.width + x) * 4;
            const r = imageData.data[index];
            const g = imageData.data[index + 1];
            const b = imageData.data[index + 2];
            ctx.fillStyle = `rgb(${r},${g},${b})`;
            ctx.beginPath();
            ctx.arc(x, y, dotSize / 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };
  }, [imageFile, mode, pixelSize, dotSize]);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.download = 'pixel-dot-art.png';
    link.href = canvasRef.current?.toDataURL('image/png') || '';
    link.click();
  };

  return (
    <div className="mt-6">
      {imageFile && (
        <>
          <canvas ref={canvasRef} className="border rounded shadow max-w-full" />
          <div className="mt-4">
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
            >
              Download as PNG
            </button>
          </div>
        </>
      )}
    </div>
  );
}
