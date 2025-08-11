# Pokémon React App

A simple React application to search, view, and browse Pokémon using the [PokéAPI](https://pokeapi.co/). Built with Vite, React, and Bootstrap.

## Features
- Search for Pokémon by name or number
- View Pokémon details: name, type, abilities, image, and more
- Browse next/previous Pokémon with preview images
- Responsive UI with Bootstrap
- Dynamic card color based on Pokémon type

## Getting Started

### Prerequisites
- Node.js (v18 or newer recommended)
- npm or yarn

### Installation
1. Clone the repository:
   ```sh
   git clone <your-repo-url>
   cd "pokemon react"/pokemon-app
   ```
2. Install dependencies:
   ```sh
   npm install
   # or
   yarn install
   ```
3. Start the development server:
   ```sh
   npm run dev
   # or
   yarn dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure
```
pokemon-app/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   ├── poke_icon.png
│   │   └── s-l400.jpg
│   ├── components/
│   │   ├── HomePage.jsx
│   │   ├── Navbar.jsx
│   │   ├── PokemonCard.jsx
│   │   └── PokemonCard.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
├── vite.config.js
└── README.md
```

## Usage
- Enter a Pokémon name or number in the search box and click "Search".
- Use the "Next" and "Previous" buttons to browse Pokémon sequentially.
- The card color changes based on the Pokémon's type.

## Technologies Used
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Bootstrap](https://getbootstrap.com/)
- [PokéAPI](https://pokeapi.co/)

## License
MIT

---

Feel free to customize this README for your needs!
