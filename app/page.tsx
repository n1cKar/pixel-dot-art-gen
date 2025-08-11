'use client';

import Link from 'next/link';
import Uploader from '../components/Uploader';
import Controls from '../components/Controls';
import CanvasProcessor from '../components/CanvasProcessor';
import { useState } from 'react';
import { motion } from "framer-motion";

export default function Home() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [mode, setMode] = useState<'pixel' | 'dot'>('pixel');
  const [pixelSize, setPixelSize] = useState(10);
  const [dotSize, setDotSize] = useState(4);

  const scrollToSection = () => {
    const section = document.getElementById("main-content");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950">

      {/* Header Section */}
      <header className="bg-white dark:bg-gray-900 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center">
              <h1 className="text-2xl font-['Pacifico'] text-blue-600 dark:text-blue-400 hover:text-blue-700">
                Pixel & Dot Art Gen
              </h1>
            </Link>
          </div>
        </div>
      </header>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 dark:bg-blue-800">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Create Stunning Pixel & Dot Art
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Upload your image, choose your style, and let our generator create stunning pixel or dot art for you.
          </p>
          <Link href="#main-content" className="inline-block">
          <motion.button
            onClick={scrollToSection}
            className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-colors whitespace-nowrap cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ amount: 0.3 }}
          >
            Get Started
          </motion.button>
          </Link>
        </div>
      </section>

      {/* About This Website */}
      <section className="py-16 bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-6">
            About This Website
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-10">
            Pixel & Dot Art Gen is a lightweight, free, and offline-capable web tool that lets you transform any image into beautiful pixel art or dotted art using the power of the native HTML5 Canvas API. 
            It’s designed to be fast, simple, and visually appealing — no sign-ups or paid APIs needed.
          </p>

          <div className="grid gap-6 md:grid-cols-3 text-left">
            <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-3">📤 Easy Upload</h3>
              <p className="text-gray-600 dark:text-gray-400">Drag & drop or select an image (JPG, PNG, WebP) and start editing instantly.</p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-3">🎨 Pixel or Dot Mode</h3>
              <p className="text-gray-600 dark:text-gray-400">Switch between pixel art and dotted art with adjustable sizes for full control.</p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-3">⚡ Live Preview & Download</h3>
              <p className="text-gray-600 dark:text-gray-400">Preview your changes in real-time and download your artwork as a PNG file.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id='main-content'>
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6">
            Upload & Customize
          </h2>

          <div className="space-y-6">
            {/* Image Upload */}
            <Uploader onImageSelect={setImageFile} />

            {/* Options */}
            <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg shadow-sm">
              <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-4">
                Options
              </h3>
              <Controls
                mode={mode}
                setMode={setMode}
                pixelSize={pixelSize}
                setPixelSize={setPixelSize}
                dotSize={dotSize}
                setDotSize={setDotSize}
              />
            </div>

            {/* Preview / Canvas */}
            <CanvasProcessor
              imageFile={imageFile}
              mode={mode}
              pixelSize={pixelSize}
              dotSize={dotSize}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-4">
              <h3 className="text-2xl font-['Pacifico'] text-blue-400 mb-4">Pixel & Dot Art Gen</h3>
              <p className="text-gray-300 leading-relaxed">
                Build pixel and dot art with ease using our intuitive web application. Create stunning designs, export them as PNG, and share your creativity with the world.
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Pixel & Dot Art Gen. Created by Nimash Mendis.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
