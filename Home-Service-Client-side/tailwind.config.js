// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     './index.html',
//     './src/**/*.{js,jsx,ts,tsx}'
//   ],
//   darkMode: 'class', 
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  darkMode: 'class', // ✅ Dark mode using 'class'
  theme: {
    extend: {
      colors: {
        // optional: single colors
        primaryBlue: '#2563EB', // blue-600
        primaryGreen: '#10B981', // emerald-600
      },
      backgroundImage: {
        // custom gradient
        'primary': 'linear-gradient(to right, #2563EB, #10B981)',
      },
    },
  },
  plugins: [],
}
