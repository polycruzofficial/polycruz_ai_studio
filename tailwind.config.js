/** @type {import('tailwindcss').Config} */

import colors from "tailwindcss/colors";

module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "@/components/**/*.{ts,tsx}",
    "./node_modules/@tremor/**/*.{js,ts,jsx,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
    },
    screens: {
      no: "0px",
      xxs: "400px",
      xs: "500px",
      sm: "640px",
      md: "768px",
      "2md": "900px",
      lg: "1024px",
      "2lg": "1152px",
      xl: "1280px",
      "2xl": "1440px",
      "3xl": "1780px",
      "4xl": "2160px",
    },
    extend: {
      transparent: "transparent",
      current: "currentColor",
      colors: {
        //PreColurs
        brand: "rgb(var(--color-brand) / <alpha-value>)",
        body: "#fcfcfc",
        warning: "#FFA500",
        "dark-mode": "#000000",
        "light-mode": "#dfdfdf",
        "light-purple": "#7367f0",
        white: "#ffff",
        black: "#000",
        "light-blue": "#1C1C1C",
        "table-heading": "#343d55",
        "light-table-heading": "#e2e2e2",
        "bright-grey": "#404656",
        "pale-silver": "#c0c0c0",
        "primary-light": "#A49BFF",
        black01: "#353945",
        "primary-dark": "#7367F0",
        "secondary-dark": "#1C1C1C",
        black20: "#40484B",
        grey: "#777E90",
        blackLight: "#141416",
        "primary-slight-light": "#A49BFF",
        "indication-green": "#10DAB6",
        "light-text-color": "#777E90",
        "light-gray": "#262626",
        //Tremor

        tremor: {
          brand: {
            faint: colors.blue[50],
            muted: colors.blue[200],
            subtle: colors.blue[400],
            DEFAULT: colors.blue[500],
            emphasis: colors.blue[700],
            inverted: colors.white,
          },
          background: {
            muted: colors.gray[50],
            subtle: colors.gray[100],
            DEFAULT: colors.white,
            emphasis: colors.gray[700],
          },
          border: {
            DEFAULT: colors.gray[200],
          },
          ring: {
            DEFAULT: colors.gray[200],
          },
          content: {
            subtle: colors.gray[400],
            DEFAULT: colors.gray[500],
            emphasis: colors.gray[700],
            strong: colors.gray[900],
            inverted: colors.white,
          },
        },

        "dark-tremor": {
          brand: {
            faint: "#0B1229",
            muted: colors.blue[950],
            subtle: colors.blue[800],
            DEFAULT: colors.blue[500],
            emphasis: colors.blue[400],
            inverted: colors.blue[950],
          },
          background: {
            muted: "#131A2B",
            subtle: colors.gray[800],
            DEFAULT: colors.gray[900],
            emphasis: colors.gray[300],
          },
          border: {
            DEFAULT: colors.gray[800],
          },
          ring: {
            DEFAULT: colors.gray[800],
          },
          content: {
            subtle: colors.gray[600],
            DEFAULT: colors.gray[500],
            emphasis: colors.gray[200],
            strong: colors.gray[50],
            inverted: colors.gray[950],
          },
        },

        gradient: {
          100: "#69EACB",
          200: "#EACCF8",
          300: "#6654F1",
        },

        //End PreColours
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
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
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

        // new colors added
        dark: "#1C1C1C",
        "white-light": "#FBFBFB",
        "white-light-01": "#E7E0EC",
        primary: "#4836FF",
        "light-grey": "#9DA1AF",
        "purple-01": "#50008E",
        coral: "#F2B8B5",
        oxblood: "#601410",
        yellow: "#FFC155",
        "pale-green": "#9BE198",
        primary10: "#4836ff1a",
        light: {
          "white-light": "#303030",
          "black-01": "#E6E8EC",
          "black-02": "#1D1B20",
          "grey-01": "#79747E",
          "black-light": "#F2F2F2",
          "primary-light": "#6B5FE8",
          "primary-light-100": "#D2CDFF",
          "primary-container": "#21005D",
          "light-container": "#E6E0E9",
          red: "#E30051",
          green: "#0A9068",
          "light-text": "#23262F",
        },
        dark: {
          "grey-01": "#CAC4D0",
          "grey-dark": "#36343B",
          "black-01": "#353945",
          "black-02": "#49454F",
          "black-light": "#141416",
          "secondary-dark": "#1C1C1C",
          "primary-light": "#A49BFF",
          "primary-dark": "#4130EA",
          "primary-dark-01": "#A49BFF33",
          red: "#FE749B",
          green: "#10DAB6",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        "tremor-small": "0.375rem",
        "tremor-default": "0.5rem",
        "tremor-full": "9999px",
      },
      dropShadow: {
        main: "0px 4px 8px rgba(0, 0, 0, 0.08)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      boxShadow: {
        main: "0px 6px 18px rgba(0, 0, 0, 0.04)",
        light: "0px 4px 4px rgba(0, 0, 0, 0.08)",
        large: "0px 8px 16px rgba(17, 24, 39, 0.1)",
        card: "0px 2px 6px rgba(0, 0, 0, 0.06)",
        tab: "0 0 10px 1px rgb(115 103 240 / 70%)",
        box: "0 4px 24px 0 rgb(34 41 47 / 24%)",
        transaction: "0px 8px 16px rgba(17, 24, 39, 0.06)",
        button:
          "0px 2px 4px rgba(0, 0, 0, 0.06), 0px 4px 6px rgba(0, 0, 0, 0.1)",
        "tremor-input": "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        "tremor-card":
          "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
        "tremor-dropdown":
          "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
        // dark
        "dark-tremor-input": "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        "dark-tremor-card":
          "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
        "dark-tremor-dropdown":
          "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
      },
      fontSize: {
        "tremor-label": ["0.75rem", { lineHeight: "1rem" }],
        "tremor-default": ["0.875rem", { lineHeight: "1.25rem" }],
        "tremor-title": ["1.125rem", { lineHeight: "1.75rem" }],
        "tremor-metric": ["1.875rem", { lineHeight: "2.25rem" }],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        blink: {
          "0%": { opacity: 0.2 },
          "20%": { opacity: 1 },
          "100%": { opacity: 0.2 },
        },
        expand: {
          "0%": {
            opacity: 0,
            transform: "scale(1)",
          },
          "30%": {
            opacity: 1,
          },
          "80%": {
            opacity: 0.5,
          },
          "100%": {
            transform: "scale(30)",
            opacity: 0,
          },
        },
        "expand-large": {
          "0%": {
            opacity: 0,
            transform: "scale(1)",
          },
          "30%": {
            opacity: 1,
          },
          "80%": {
            opacity: 0.5,
          },
          "100%": {
            transform: "scale(96)",
            opacity: 0,
          },
        },
        moveUp: {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-20px)" },
        },
        moveUpSmall: {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-10px)" },
        },
        scaleUp: {
          "0%": { transform: "scale(0)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        blink: "blink 1.4s infinite both;",
        "move-up": "moveUp 500ms infinite alternate",
        "scale-up": "scaleUp 500ms infinite alternate",
        "drip-expand": "expand 500ms ease-in forwards",
        "drip-expand-large": "expand-large 600ms ease-in forwards",
        "move-up-small": "moveUpSmall 500ms infinite alternate",
      },
    },
  },
  safelist: [
    {
      pattern:
        /^(bg-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950))$/,
      variants: ['hover', 'ui-selected'],
    },
    {
      pattern:
        /^(text-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950))$/,
      variants: ['hover', 'ui-selected'],
    },
    {
      pattern:
        /^(border-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950))$/,
      variants: ['hover', 'ui-selected'],
    },
    {
      pattern:
        /^(ring-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950))$/,
    },
    {
      pattern:
        /^(stroke-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950))$/,
    },
    {
      pattern:
        /^(fill-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950))$/,
    },
    ...[
      "[#4836FF]",  // primary
      "[#6B5FE8]",  // light-primary-light
      "[#A49BFF]",  // dark-primary-light
      "[#A49BFF33]",  // dark-primary-dark-01
      "[#FE749B]",  // red
      "[#10DAB6]",  // green
      "[#FFC155]",  // yellow
    ].flatMap((customColor) => [
      `bg-${customColor}`,
      `border-${customColor}`,
      `hover:bg-${customColor}`,
      `hover:border-${customColor}`,
      `hover:text-${customColor}`,
      `fill-${customColor}`,
      `ring-${customColor}`,
      `stroke-${customColor}`,
      `text-${customColor}`,
      `ui-selected:bg-${customColor}`,
      `ui-selected:border-${customColor}`,
      `ui-selected:text-${customColor}`,
    ]),
  ],
  plugins: [
    require("@headlessui/tailwindcss"),
    require("tailwindcss-animate"),
    require("@tailwindcss/typography"),
    require("@tailwindcss/forms"),
  ],
};
