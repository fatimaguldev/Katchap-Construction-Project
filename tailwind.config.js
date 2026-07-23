// export default {
//     darkMode: "class",
//     content: [
//       "./index.html",
//       "./src/**/*.{js,ts,jsx,tsx}",
//     ],
   
//     theme: {
//       extend: {
//         colors: {
//           primary: "#7a89fe",
//           primarylight: "#dde2ff",
//           accent: "#17b293",
//           accentlight: "#b2e6da",
//           warning: "#fc8378",
//           warninglight: "#ffd8d2",
//           border:"#E6E6E6"
//         },
//       },
//     },
//     plugins: [],
//   };
/** @type {import('tailwindcss').Config} */
export default {
  // darkMode: ['class', '[data-theme="dark"]'],
   // Support both class and data attribute
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Roboto", "ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [],
}
