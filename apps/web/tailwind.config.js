/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#ec7f13",
                "primary-dark": "#d66e0d",
                "background-light": "#f8f7f6",
                "background-dark": "#221910",
                "surface-light": "#ffffff",
                "surface-dark": "#2d241b",
                "text-main": "#1b140d",
                "text-secondary": "#9a734c",
                "chat-bg-light": "#fcfaf8",
                "chat-bg-dark": "#1a120b",
            },
            fontFamily: {
                "display": ["Plus Jakarta Sans", "sans-serif"],
                "body": ["Noto Sans", "sans-serif"],
            },
            borderRadius: { "DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "2xl": "1rem", "full": "9999px" },
        },
    },
    plugins: [],
}
