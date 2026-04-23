/** @type {import('tailwindcss').Config} */
module.exports = {
  // En móvil usamos esta ruta para que encuentre todo
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Mantenemos tus códigos exactos pero en una estructura plana
        // para que NativeWind no se maree
        sarah: {
          bg: "#f5f8fd",
          surface: "#dfe2e8",
          text: "#1f293b",
          textMuted: "#67778c",
          accent: "#0db17f",
          hover: "#17785a",
          // Definimos los oscuros por separado para usarlos con dark:bg-sarah-darkBg
          darkBg: "#1f273a",
          darkSurface: "#1c2436",
          darkText: "#f1f6fa",
          darkTextMuted: "#90a1b2",
          darkAccent: "#35b498",
          darkHover: "#12956c",
        }
      },
    },
  },
  plugins: [],
};