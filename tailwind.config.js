/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
            backgroundImage: {
        'primary-gradient': 'linear-gradient(132.27deg, #1f43cd 9.16%, #04e759 96.12%)',
      },
    },
  },
  plugins: [],
}

