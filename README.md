# UniStore

UniStore is an MVP **campus marketplace** that connects students to:
- Buy and sell used goods (UniStore)
- Order peer‑to‑peer late‑night food (NiteBite)

It is built with **React**, **Tailwind CSS**, and **Firebase**, and deployed on Vercel.

 **Live demo:** https://uni-store-rho.vercel.app/  

---

## Features

-  **UniStore – Used goods marketplace**
  - Browse listings for common student items (books, electronics, etc.)
  - Post items for sale with images, price, and description
  - Simple, campus‑focused UI so students can discover deals quickly

-  **NiteBite – Late‑night food**
  - Peer‑to‑peer late‑night food ordering concept for students
  - Students can act as informal “vendors” for snacks or quick meals
  - Request and order food from nearby campus peers

-  **Student‑first UX**
  - Clean, responsive landing page
  - Mobile‑friendly layouts built with Tailwind CSS
  - Flows designed around common campus needs

-  **Modern stack**
  - **React** for the component‑based frontend
  - **Tailwind CSS** for rapid, utility‑first styling
  - **Firebase** (Auth/Firestore/Storage) as the backend‑as‑a‑service
  - Deployed via **Vercel** for quick previews and easy hosting

> 

---

## Project structure

The main application code lives in the `UniStore2.0` directory.

```bash
UniStore/
├─ UniStore2.0/        # Main app source (React + Tailwind + Firebase)
├─ node_modules/       # Dependencies (auto‑generated)
├─ package.json        # Project metadata and scripts
├─ package-lock.json   # Locked dependency versions
├─ postcss.config.js   # PostCSS/Tailwind config
├─ tailwind.config.js  # Tailwind CSS configuration
└─ react script1.jsx   # Legacy / experimental script
```

---

## Getting started

### Prerequisites

- Node.js (LTS recommended)
- npm or yarn
- A Firebase project (for Auth/Firestore/Storage) if you want full functionality

### 1. Clone the repository

```bash
git clone https://github.com/Paraphylus/UniStore.git
cd UniStore
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Configure Firebase

1. Create a Firebase project in the Firebase console.
2. Enable the services you need (Auth, Firestore, Storage, etc.).
3. Create a web app and copy the Firebase config.
4. Add your config to the project (for example via an `.env` file or a `firebaseConfig.js` module), matching the way the app imports Firebase.

> Since this is an MVP, please check the source in `UniStore2.0` to see where Firebase is initialized and wire your configuration accordingly.

### 4. Run the development server

```bash
npm run dev
# or
npm start   # depending on how the scripts in package.json are defined
```

Then open your browser at:

```text
http://localhost:3000
```

(or whichever port your dev server prints in the console).

---

## Available scripts

Check `package.json` for the exact list of scripts. Common ones will look like:

- `npm run dev` – Start the development server
- `npm run build` – Create a production build
- `npm run preview` or `npm run start` – Run the production build locally
- 
Feel free to open an issue if you have suggestions or want to contribute.

---

## Contributing

Contributions, feedback, and feature ideas are welcome!

1. Fork the repo
2. Create a feature branch:
   ```bash
   git checkout -b feature/my-feature
   ```
3. Commit your changes:
   ```bash
   git commit -m "Add my feature"
   ```
4. Push to your branch and open a Pull Request

---

## Author

**Paraphylus (Shivansh Srivastava)**  
GitHub: https://github.com/Paraphylus
