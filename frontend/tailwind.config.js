/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            colors: {
                primary: {
                    DEFAULT: '#0F766E',
                    light: '#F0FDFA',
                    dark: '#0D655E',
                },
            }
        },
    },
    plugins: [
        function ({ addUtilities }) {
            const newUtilities = {
                '.text-glow': {
                    'text-shadow': '0 0 20px rgba(255, 255, 255, 0.1)',
                },
                '.text-gradient': {
                    'background-clip': 'text',
                    '-webkit-background-clip': 'text',
                    'color': 'transparent',
                    'background-image': 'linear-gradient(to right, #34d399, #06b6d4)', // emerald-400 to cyan-500
                },
            }
            addUtilities(newUtilities)
        },
    ],
}
