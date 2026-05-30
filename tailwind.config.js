/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0B1220',
          secondary: '#121A2B',
          card: 'rgba(18,26,43,0.85)',
        },
        accent: {
          red: '#D62828',
          'red-light': '#E84545',
          yellow: '#F4C430',
          'yellow-light': '#F9D870',
          blue: '#3B82F6',
          'blue-light': '#60A5FA',
        },
        text: {
          primary: '#F8FAFC',
          secondary: 'rgba(248,250,252,0.65)',
          muted: 'rgba(248,250,252,0.35)',
        },
        border: {
          subtle: 'rgba(248,250,252,0.06)',
          accent: 'rgba(244,196,48,0.2)',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      fontSize: {
        'h1': ['clamp(40px, 6vw, 72px)', { lineHeight: '1.1', fontWeight: '700' }],
        'h2': ['clamp(28px, 3.5vw, 48px)', { lineHeight: '1.15', fontWeight: '700' }],
        'h3': ['clamp(20px, 2vw, 28px)', { lineHeight: '1.25', fontWeight: '600' }],
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease forwards',
        'fade-in': 'fadeIn 0.8s ease forwards',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'scan': 'scanLine 8s linear infinite',
        'circuit': 'circuitFlow 4s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(244,196,48,0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(244,196,48,0.4), 0 0 80px rgba(244,196,48,0.1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        circuitFlow: {
          '0%': { strokeDashoffset: '100' },
          '100%': { strokeDashoffset: '0' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'tech-gradient': 'linear-gradient(135deg, #0B1220 0%, #121A2B 100%)',
        'red-gradient': 'linear-gradient(135deg, #D62828, #8B0000)',
        'gold-gradient': 'linear-gradient(135deg, #F4C430, #C49020)',
      },
      boxShadow: {
        'card': '0 4px 24px rgba(0,0,0,0.4), 0 1px 4px rgba(0,0,0,0.2)',
        'card-hover': '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(244,196,48,0.15)',
        'glow-red': '0 0 30px rgba(214,40,40,0.3)',
        'glow-yellow': '0 0 20px rgba(244,196,48,0.25)',
        'glow-blue': '0 0 20px rgba(59,130,246,0.25)',
        'inner-glow': 'inset 0 1px 0 rgba(248,250,252,0.06)',
      },
    },
  },
  plugins: [],
};
