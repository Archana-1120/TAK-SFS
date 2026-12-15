/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        heading: [
          "Poppins",
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Legacy alias mapped to Crimson Maroon
        teal: {
          DEFAULT: "#8D0D19",
          dark: "#6D0711",
          light: "#AE1927",
          50: "#FDF3F4",
          100: "#F9E2E4",
          200: "#F0C7CB",
          500: "#AE1927",
          600: "#8D0D19",
          700: "#6D0711",
        },
        // Signature Logo Crimson Maroon
        maroon: {
          DEFAULT: "#8D0D19",
          dark: "#6D0711",
          deep: "#52050D",
          light: "#AE1927",
          50: "#FDF4F5",
          100: "#F9E4E6",
          200: "#EFC8CC",
          600: "#8D0D19",
          700: "#6D0711",
        },
        // Warm Champagne & Sunlit Gold
        gold: {
          DEFAULT: "#D4A44C",
          bright: "#F6CE73",
          dark: "#A97B27",
          deep: "#7B5614",
          50: "#FCF8EE",
          100: "#F8EED8",
          200: "#EEDBB2",
          400: "#E6BC63",
          500: "#D4A44C",
        },
        // Silky Warm Cream Surfaces (matching organic wave bands)
        cream: {
          50: "#FCF9F4",
          100: "#F7EFE2",
          200: "#EDE0CC",
        },
        // Compliance Emerald
        compliance: {
          DEFAULT: "#1E8754",
          light: "#EAF7F0",
          border: "#BCE4CE",
        },
        coral: {
          DEFAULT: "#FF6B5B",
          dark: "#E55A4C",
          50: "#FFF0EE",
          100: "#FFE1DD",
        },
        orange: {
          DEFAULT: "#EA7A28",
          50: "#FFF7ED",
          100: "#FFEDD5",
        },
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "calc(var(--radius) - 6px)",
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        xs: "0 1px 3px 0 rgb(30 25 26 / 0.05)",
        card: "0 8px 30px rgba(30, 25, 26, 0.06)",
        "card-hover": "0 16px 40px rgba(141, 13, 25, 0.09)",
        pill: "0 14px 40px rgba(30, 25, 26, 0.08)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
