import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: 'var(--card)',
        'card-foreground': 'var(--card-foreground)',
        primary: 'var(--primary)',
        'primary-foreground': 'var(--primary-foreground)',
        secondary: 'var(--secondary)',
        'secondary-foreground': 'var(--secondary-foreground)',
        muted: 'var(--muted)',
        'muted-foreground': 'var(--muted-foreground)',
        accent: 'var(--accent)',
        'accent-foreground': 'var(--accent-foreground)',
        destructive: 'var(--destructive)',
        border: 'var(--border)',
        ring: 'var(--ring)',
        green: {
          DEFAULT: 'var(--green)',
          light: 'rgba(43, 194, 135, 0.12)',
        },
        warning: {
          DEFAULT: 'var(--warning)',
          light: 'rgba(255, 148, 71, 0.2)',
        },
        'accent-light': 'rgba(0, 104, 255, 0.12)',
        'sidebar-bg': 'var(--sidebar)',
        'sidebar-foreground': 'var(--sidebar-foreground)',
        'sidebar-primary': 'var(--sidebar-primary)',
        'sidebar-primary-foreground': 'var(--sidebar-primary-foreground)',
        'sidebar-accent': 'var(--sidebar-accent)',
        'sidebar-border': 'var(--sidebar-border)',
      },
      borderRadius: {
        card: 'var(--radius-card)',
      },
      boxShadow: {
        card: 'var(--elevation-sm)',
      },
      fontFamily: {
        sans: ['Switzer', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['10px', '1.5'],
        xs: ['12px', '1.5'],
        sm: ['14px', '1.5'],
        base: ['14px', '1.5'],
        lg: ['18px', '1.5'],
        xl: ['24px', '1.5'],
        '2xl': ['28px', '1.5'],
        '3xl': ['32px', '1.5'],
        '4xl': ['40px', '1.5'],
      },
    },
  },
  plugins: [],
} satisfies Config
