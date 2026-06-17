/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#F9FAFB',
        surface: '#FFFFFF',
        surfaceAlt: '#F2E3C6',
        primary: '#006C67',
        primarySoft: '#0F766E',
        accent: '#E36F1E',
        textMain: '#111827',
        textMuted: '#6B7280',
        borderSubtle: '#E5E7EB',
        success: '#059669',
        ratingGold: '#F59E0B',
        whatsapp: '#25D366',
      },
      boxShadow: {
        soft: '0 18px 45px rgba(15, 23, 42, 0.08)',
        card: '0 14px 30px rgba(15, 23, 42, 0.05)',
      },
      borderRadius: {
        card: '1.25rem', // ~rounded-2xl
      },
      fontFamily: {
        heading: ["'Playfair Display'", 'Times New Roman', 'serif'],
        sans: ["'Source Sans 3'", 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
