/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        rubik: ['Rubik', 'sans-serif'],
      },
      fontSize:{
        reallyLg: "50px",
        reallySm: "20px",
        reallyMd: "34px",
        smallest: "17px",
        reallyX: "40px",
        reallyXl: "100px"

      },
      backgroundColor:{
        gray_config:"#c9c9c9"
      },
      colors:{
        slateText:"#8c8c8c"
      }
    },
  },
  plugins: [],
}