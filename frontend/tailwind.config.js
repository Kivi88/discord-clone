/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Dark theme colors
        dark: {
          bg: '#0f1720',
          surface: '#121620',
          hover: '#1a1f2e',
          border: '#2a2f3e',
        },
        // Light theme colors
        light: {
          bg: '#f4f5f7',
          surface: '#ffffff',
          hover: '#e8eaed',
          border: '#d1d5db',
        },
        // Text colors
        text: {
          primary: '#e6eef6',
          secondary: '#9aa4b2',
          dark: '#1f2937',
          muted: '#6b7280',
        },
        // Accent colors
        accent: {
          teal: '#6ee7b7',
          purple: '#8b5cf6',
          gradient: 'linear-gradient(135deg, #6ee7b7 0%, #8b5cf6 100%)',
        },
        // Status colors
        status: {
          online: '#7ee787',
          idle: '#fbbf24',
          dnd: '#ff7b7b',
          offline: '#6b7280',
        },
        // Semantic colors
        error: '#ff7b7b',
        success: '#7ee787',
        warning: '#fbbf24',
        info: '#60a5fa',
      },
      fontFamily: {
        sans: ['Inter', 'IBM Plex Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      borderRadius: {
        'sm': '4px',
        'DEFAULT': '8px',
        'lg': '12px',
      },
      boxShadow: {
        'sm': '0 2px 8px rgba(0, 0, 0, 0.1)',
        'DEFAULT': '0 4px 12px rgba(0, 0, 0, 0.15)',
        'lg': '0 8px 24px rgba(0, 0, 0, 0.2)',
        'glow': '0 0 20px rgba(110, 231, 183, 0.3)',
      },
      animation: {
        'slide-up': 'slideUp 0.2s ease-out',
        'slide-down': 'slideDown 0.2s ease-out',
        'fade-in': 'fadeIn 0.15s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
