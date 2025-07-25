/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // Colors from Figma design system
      colors: {
        primary: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#9333EA', // Primary color from Figma
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
        },
        secondary: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#EC4899', // Secondary color from Figma
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
        },
        accent: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#F97316', // Accent color from Figma
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        gray: {
          50: '#f9fafb',
          100: '#F3F4F6', // Background gray from Figma
          200: '#E5E7EB', // Border gray from Figma
          300: '#D1D5DB', // Light gray from Figma
          400: '#9CA3AF', // Medium gray from Figma
          500: '#6b7280',
          600: '#4B5563', // Text gray from Figma
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
        // Custom colors for todo app
        todo: {
          background: '#FFFFFF',
          surface: '#F3F4F6',
          border: '#E5E7EB',
          'border-light': '#D1D5DB',
          text: '#000000',
          'text-secondary': '#4B5563',
          'text-muted': '#9CA3AF',
        }
      },
      // Typography from Figma
      fontFamily: {
        sans: ['Roboto', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'xs': ['12px', { lineHeight: '1.5' }],
        'sm': ['14px', { lineHeight: '1.5' }],
        'base': ['16px', { lineHeight: '1.5' }], // Body text from Figma
        'lg': ['18px', { lineHeight: '1.5' }],
        'xl': ['20px', { lineHeight: '1.4' }], // Heading 2 from Figma
        '2xl': ['24px', { lineHeight: '1.33' }], // Heading 1 from Figma
        '3xl': ['30px', { lineHeight: '1.2' }],
        '4xl': ['36px', { lineHeight: '1.1' }],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700', // Used for headings in Figma
      },
      // Spacing based on 8px grid system from Figma
      spacing: {
        '0.5': '2px',
        '1': '4px',
        '1.5': '6px',
        '2': '8px', // Base grid unit
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px', // Common padding from Figma
        '7': '28px',
        '8': '32px',
        '9': '36px',
        '10': '40px',
        '11': '44px',
        '12': '48px',
      },
      // Border radius from Figma
      borderRadius: {
        'none': '0',
        'sm': '4px',
        'DEFAULT': '8px', // Primary border radius from Figma
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '24px',
        'full': '9999px', // For circular elements
      },
      // Box shadows
      boxShadow: {
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'card-hover': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'card-focus': '0 0 0 3px rgba(147, 51, 234, 0.1)',
      },
      // Animation durations
      transitionDuration: {
        '200': '200ms',
        '300': '300ms',
      },
      // Container max widths
      maxWidth: {
        'todo': '480px',
        'app': '1200px',
      },
    },
  },
  plugins: [],
} 