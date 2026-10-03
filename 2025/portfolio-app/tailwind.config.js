/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Cosmic Data Theme
                background: '#0a0a16', // Very dark blue/black
                surface: '#13132b',    // Slightly lighter blue/black
                surfaceHighlight: '#1c1c3f',
                primary: '#6366f1',    // Indigo-500
                secondary: '#a855f7',  // Purple-500
                accent: '#22d3ee',     // Cyan-400
                text: '#f8fafc',       // Slate-50
                textMuted: '#94a3b8',  // Slate-400
                border: '#2e2e5c',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                mono: ['Fira Code', 'monospace'],
            },
            animation: {
                'blob': 'blob 7s infinite',
            },
            keyframes: {
                blob: {
                    '0%': { transform: 'translate(0px, 0px) scale(1)' },
                    '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
                    '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
                    '100%': { transform: 'translate(0px, 0px) scale(1)' },
                }
            }
        },
    },
    plugins: [],
}
