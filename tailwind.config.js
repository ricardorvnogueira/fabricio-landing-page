/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Archivo', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Azul-marinho profundo ("ink") — não preto puro
        ink: {
          DEFAULT: '#0B1E3F',
          900: '#081831',
          800: '#0B1E3F',
          700: '#10294F',
        },
        // Azul corporativo
        azure: {
          DEFAULT: '#1D4ED8',
          400: '#3B82F6',
          500: '#2563EB',
          600: '#1D4ED8',
          700: '#1E40AF',
        },
        sky: {
          soft: '#EAF1FF',
          mid: '#DBE7FF',
          line: '#CBD9F2',
        },
        canvas: {
          DEFAULT: '#F6F8FD',
          pure: '#FFFFFF',
        },
        slatey: '#56688A',
      },
      boxShadow: {
        card: '0 24px 60px -28px rgba(11, 30, 63, 0.28)',
        soft: '0 12px 36px -18px rgba(11, 30, 63, 0.20)',
        glow: '0 0 0 1px rgba(29, 78, 216, 0.12), 0 30px 80px -30px rgba(29, 78, 216, 0.45)',
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      backgroundImage: {
        mesh:
          'radial-gradient(60% 60% at 12% 8%, rgba(59,130,246,0.18) 0%, rgba(59,130,246,0) 60%), radial-gradient(50% 50% at 95% 0%, rgba(29,78,216,0.16) 0%, rgba(29,78,216,0) 55%), radial-gradient(45% 45% at 85% 95%, rgba(125,168,255,0.18) 0%, rgba(125,168,255,0) 60%)',
        grid:
          'linear-gradient(rgba(11,30,63,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(11,30,63,0.045) 1px, transparent 1px)',
      },
      screens: {
        wide: '1440px',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        drawline: {
          to: { strokeDashoffset: '0' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        drawline: 'drawline 2.4s ease-out forwards',
      },
    },
  },
  plugins: [],
}
