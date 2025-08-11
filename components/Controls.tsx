'use client';

interface Props {
  mode: 'pixel' | 'dot';
  setMode: (mode: 'pixel' | 'dot') => void;
  pixelSize: number;
  setPixelSize: (size: number) => void;
  dotSize: number;
  setDotSize: (size: number) => void;
}

export default function Controls({ mode, setMode, pixelSize, setPixelSize, dotSize, setDotSize }: Props) {
  return (
    <div className="mb-6 flex flex-col md:flex-row gap-4 items-center">
      {/* Mode Toggle */}
      <div className="flex gap-2">
        <button
          onClick={() => setMode('pixel')}
          className={`px-4 py-2 rounded ${mode === 'pixel' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
        >
          Pixel Mode
        </button>
        <button
          onClick={() => setMode('dot')}
          className={`px-4 py-2 rounded ${mode === 'dot' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
        >
          Dot Mode
        </button>
      </div>

      {/* Sliders */}
      {mode === 'pixel' && (
        <div className="flex items-center gap-2">
          <label>Pixel Size:</label>
          <input
            type="range"
            min={2}
            max={50}
            value={pixelSize}
            onChange={(e) => setPixelSize(Number(e.target.value))}
          />
        </div>
      )}
      {mode === 'dot' && (
        <div className="flex items-center gap-2">
          <label>Dot Size:</label>
          <input
            type="range"
            min={2}
            max={20}
            value={dotSize}
            onChange={(e) => setDotSize(Number(e.target.value))}
          />
        </div>
      )}
    </div>
  );
}
