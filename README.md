# 🎨 Pixel & Dot Art Gen

A sleek, responsive **Next.js web application** that transforms any image into **pixel art** or **dot art** — right in your browser.
Upload an image, tweak the styles, preview changes instantly, and export your masterpiece as a PNG.

---

## 🚀 Features

* **📤 Easy Image Upload**
  Drag & drop or select from your device (JPG, PNG, WebP supported).

* **🎨 Pixel & Dot Modes**
  Toggle between pixel art or dotted style with adjustable sizes.

* **⚡ Live Preview**
  See your changes in real-time without page reloads.

* **💾 One-Click Download**
  Save your generated artwork as a PNG file.

* **🌙 Dark Mode Support**
  Looks great in both light and dark themes.

* **📱 Fully Responsive**
  Works beautifully on desktop, tablet, and mobile devices.

---

## 📂 Project Structure

```
project-root/
├── components/
│   ├── Uploader.tsx         # Handles image upload
│   ├── Controls.tsx         # Pixel/Dot settings controls
│   ├── CanvasProcessor.tsx  # Image rendering logic
├── app/
│   ├── page.tsx             # Main page layout & sections
│   ├── globals.css          # TailwindCSS base styles
├── public/                  # Static assets
├── package.json
└── README.md
```

---

## 🛠️ Tech Stack

* **Framework**: [Next.js 13+ (App Router)](https://nextjs.org/)
* **Styling**: [Tailwind CSS](https://tailwindcss.com/)
* **Animations**: [Framer Motion](https://www.framer.com/motion/)
* **Canvas Rendering**: HTML5 Canvas API (native)

---

---

## Demo

* **Demo**: [pixel-dot-art-gen](https://pixel-dot-art-gen.vercel.app)

---

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/n1cKar/pixel-dot-art-gen.git
   cd pixel-dot-art-gen
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

   or

   ```bash
   yarn install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Then visit **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 🖱️ Usage

1. Click **"Get Started"** or scroll to the customization section.
2. **Upload** your image (JPG, PNG, WebP).
3. Select either **Pixel Mode** or **Dot Mode**.
4. Adjust **pixel size** or **dot size** with the sliders.
5. Preview your changes instantly.
6. Hit **"Download PNG"** to save your creation.

---

## 📸 Screenshots

![App Screenshot 1](./app_pics/1.png)
![App Screenshot 2](./app_pics/2.png)
![App Screenshot 3](./app_pics/3.png)

---


## 📄 License

This project is licensed under the **MIT License** — feel free to modify and use it in your own projects.

---

## 💡 Author

Created by **Nimash Mendis** — [GitHub](https://github.com/n1cKar) • [Email](nimash.mendis0202@gmail.com)

---