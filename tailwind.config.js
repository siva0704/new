/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-void': '#020408',
        'bg-deep': '#040c14',
        'bg-surface': '#071220',
        'cyber-blue': '#00d4ff',
        'cyber-blue-dim': '#0099cc',
        'cyber-blue-glow': '#00d4ff44',
        'cyber-accent': '#00ffcc',
        'white-line': '#ffffff22',
        'white-soft': '#ffffffcc',
        'white-dim': '#ffffff66',
        'white-ghost': '#ffffff11',
        'brand-danger': '#ff3355',
        'brand-warn': '#ffaa00',
        'brand-success': '#00ff88',
      },
      fontFamily: {
        display: ['Orbitron', 'monospace'],
        body: ['Rajdhani', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'glass-bg': 'rgba(7, 18, 32, 0.65)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 212, 255, 0.08)',
        'neon': '0 0 10px rgba(0, 212, 255, 0.5), 0 0 20px rgba(0, 212, 255, 0.3)',
      }
    },
  },
  plugins: [],
}
