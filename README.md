# 🧊 javascript-product-showcase

**3D Shop**: a dark product showcase where every product card tilts in 3D as your mouse moves over it. It is built with React 19, Tailwind CSS v4 and React Router.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

![3D Shop home page](screenshots/01-home-desktop.webp)

## 📑 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🕹 How to Use](#-how-to-use)
- [🚀 Getting Started](#-getting-started)
- [🗂 Structure](#-structure)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- 🧊 **3D tilt cards**: each card rotates up to ±7.5° on the X and Y axes, following the cursor, and springs back when the mouse leaves.
- 🌐 **Three pages**: Home (featured products), Products (full collection) and About (stats), using client-side routing.
- 🚫 **404 page**: unknown URLs show a "Page not found" screen with a link back home.
- ⭐ **Product details**: photo, name, short description, star rating, category, price and a "Buy Now" button.
- 📱 **Responsive layout**: three columns on desktop, one on phones, with a compact navbar on small screens.
- 🌙 **Dark design**: near-black background, cyan accents and soft glowing shadows.
- 🧩 **Icons**: Lucide icons in the navbar and ratings, plus hand-made SVG social icons in the footer.
- 🗃 **Data-driven**: all products live in a single file, `src/data/products.js`.

## 📸 Screenshots

| Home | 3D tilt on hover |
|---|---|
| ![Home](screenshots/02-home-full.webp) | ![Card tilt](screenshots/03-card-tilt.webp) |

| Products | Products, tilted card |
|---|---|
| ![Products](screenshots/04-products-desktop.webp) | ![Products tilt](screenshots/05-products-tilt.webp) |

| About | Footer |
|---|---|
| ![About](screenshots/06-about-desktop.webp) | ![Footer](screenshots/07-footer.webp) |

| 404 page | Tablet (820 px) |
|---|---|
| ![Not found](screenshots/08-not-found.webp) | ![Tablet](screenshots/13-home-tablet.webp) |

### 📱 Mobile (390 px)

| Home | Home (full) | Products | About |
|---|---|---|---|
| ![Mobile home](screenshots/09-home-mobile.webp) | ![Mobile home full](screenshots/10-home-mobile-full.webp) | ![Mobile products](screenshots/11-products-mobile.webp) | ![Mobile about](screenshots/12-about-mobile.webp) |

## 🕹 How to Use

1. 🏠 Open the **Home** page to see the featured products.
2. 🖱 Move the mouse over a card: it tilts toward the cursor in 3D.
3. 🛍 Use **Products** in the navbar for the full collection, and **About** for the shop stats.
4. ✏️ To add your own products, edit `src/data/products.js`. Each item needs `id`, `name`, `price`, `category`, `rating`, `desc` and `img`.

## 🚀 Getting Started

You need **Node.js 20.19+** (or 22.12+) and npm.

```bash
git clone https://github.com/Iqbolshoh/javascript-product-showcase.git
cd javascript-product-showcase
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

| Command | What it does |
|---|---|
| `npm run dev` | 🔥 Starts the dev server with hot reload |
| `npm run build` | 📦 Builds the production bundle into `dist/` |
| `npm run preview` | 👀 Serves the built `dist/` locally |
| `npm run lint` | 🧹 Runs ESLint |

> 💡 The app uses `BrowserRouter`. When you deploy `dist/` to a static host, send unknown paths to `index.html` so that `/products` and `/about` still work after a page refresh.

## 🗂 Structure

```
javascript-product-showcase/
├── index.html              # HTML entry
├── vite.config.js          # Vite + React (React Compiler) + Tailwind plugins
├── eslint.config.js
├── public/                 # favicon and static icons
├── screenshots/            # images used in this README
└── src/
    ├── main.jsx            # React root
    ├── App.jsx             # router and page layout
    ├── index.css           # Tailwind import and base styles
    ├── components/
    │   ├── Navbar.jsx      # top navigation
    │   ├── ProductCard.jsx # 3D tilt card
    │   ├── Footer.jsx      # pages and social links
    │   └── Icons.jsx       # custom SVG social icons
    ├── data/
    │   └── products.js     # product list
    └── pages/
        ├── Home.jsx
        ├── Products.jsx
        ├── About.jsx
        └── NotFound.jsx    # 404 page
```

## 🛠 Tech Stack

- ⚛️ **React 19** with the React Compiler (Babel preset)
- ⚡ **Vite 8** (Rolldown) for dev server and build
- 🎨 **Tailwind CSS 4** through `@tailwindcss/vite`
- 🧭 **React Router 7** for routing
- 🖼 **Lucide React** for icons
- 🧊 CSS 3D transforms (`perspective`, `rotateX`, `rotateY`) for the tilt effect
- 🧹 **ESLint 10** with the React Hooks and React Refresh plugins

## 🤝 Contributing

Contributions are welcome. 🎯

1. 🍴 Fork the repository.
2. 🌿 Create a branch: `git checkout -b feature/my-idea`.
3. ✅ Run `npm run lint` and `npm run build`.
4. 📬 Open a pull request.

💡 Ideas: a product detail page, a cart, category filters and search, touch/gyroscope tilt on phones, and real 3D models with Three.js.

## 📄 License

This project is released under the [MIT License](LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and talking about tech, business and creative ideas. You can reach me here:

<div align="center">
  <table>
    <tr>
      <td>
        <a href="https://iqbolshoh.uz" target="_blank">
          <img src="https://img.icons8.com/color/48/domain.png"
               height="40" width="40" alt="Website" title="Website" />
        </a>
      </td>
      <td>
        <a href="mailto:iilhomjonov777@gmail.com" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/gmail.svg"
               height="40" width="40" alt="Email" title="Email" />
        </a>
      </td>
      <td>
        <a href="https://github.com/iqbolshoh" target="_blank">
          <img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/github.svg"
               height="40" width="40" alt="GitHub" title="GitHub" />
        </a>
      </td>
      <td>
        <a href="https://linkedin.com/in/iqbolshoh" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/linkedin.svg"
               height="40" width="40" alt="LinkedIn" title="LinkedIn" />
        </a>
      </td>
      <td>
        <a href="https://t.me/+998997799333" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/telegram.svg"
               height="40" width="40" alt="Telegram" title="Telegram" />
        </a>
      </td>
      <td>
        <a href="https://wa.me/998997799333" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/whatsapp.svg"
               height="40" width="40" alt="WhatsApp" title="WhatsApp" />
        </a>
      </td>
      <td>
        <a href="https://instagram.com/iqbolshoh.dev" target="_blank">
          <img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/instagram.svg"
               height="40" width="40" alt="Instagram" title="Instagram" />
        </a>
      </td>
      <td>
        <a href="https://x.com/iqbolshoh_dev" target="_blank">
          <img src="https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white"
               height="40" width="40" alt="X" title="X (Twitter)" />
        </a>
      </td>
      <td>
        <a href="https://www.youtube.com/@iqbolshoh_dev" target="_blank">
          <img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/youtube.svg"
               height="40" width="40" alt="YouTube" title="YouTube" />
        </a>
      </td>
    </tr>
  </table>
</div>
