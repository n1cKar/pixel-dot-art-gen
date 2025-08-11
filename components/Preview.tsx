'use client';

import { useRef, useEffect } from 'react';

interface Props {
  processedImage: HTMLCanvasElement | null;
}

export default function Preview({ processedImage }: Props) {
  const previewRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (processedImage && previewRef.current) {
      const ctx = previewRef.current.getContext('2d');
      if (!ctx) return;
      previewRef.current.width = processedImage.width;
      previewRef.current.height = processedImage.height;
      ctx.clearRect(0, 0, previewRef.current.width, previewRef.current.height);
      ctx.drawImage(processedImage, 0, 0);
    }
  }, [processedImage]);

  const handleDownload = () => {
    if (!previewRef.current) return;
    const link = document.createElement('a');
    link.download = 'pixel-dot-art.png';
    link.href = previewRef.current.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="mt-6">
      {processedImage && (
        <>
          <canvas ref={previewRef} className="border rounded shadow max-w-full" />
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
