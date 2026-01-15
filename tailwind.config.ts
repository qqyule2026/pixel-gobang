import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
  	container: {
  		center: true,
  		padding: '2rem',
  		screens: {
  			'2xl': '1400px'
  		}
  	},
  	extend: {
  		colors: {
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			sidebar: {
  				DEFAULT: 'hsl(var(--sidebar-background))',
  				foreground: 'hsl(var(--sidebar-foreground))',
  				primary: 'hsl(var(--sidebar-primary))',
  				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
  				accent: 'hsl(var(--sidebar-accent))',
  				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
  				border: 'hsl(var(--sidebar-border))',
  				ring: 'hsl(var(--sidebar-ring))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
		keyframes: {
			'accordion-down': {
				from: { height: '0' },
				to: { height: 'var(--radix-accordion-content-height)' }
			},
			'accordion-up': {
				from: { height: 'var(--radix-accordion-content-height)' },
				to: { height: '0' }
			},
			'piece-drop': {
				'0%': { transform: 'scale(1.5)', opacity: '0' },
				'60%': { transform: 'scale(0.95)', opacity: '1' },
				'80%': { transform: 'scale(1.05)' },
				'100%': { transform: 'scale(1)' }
			},
			'board-shake': {
				'0%, 100%': { transform: 'translateY(0)' },
				'50%': { transform: 'translateY(2px)' }
			},
			'particle-fly': {
				'0%': { transform: 'translate(0, 0) scale(1)', opacity: '1' },
				'100%': { transform: 'translate(var(--tx), var(--ty)) scale(0)', opacity: '0' }
			},
			'pulse-glow': {
				'0%, 100%': { boxShadow: '0 0 0 0 hsl(var(--neon-green) / 0)' },
				'50%': { boxShadow: '0 0 12px 4px hsl(var(--neon-green) / 0.6)' }
			},
			'warning-shake': {
				'0%, 100%': { transform: 'translateX(0)' },
				'25%': { transform: 'translateX(-2px)' },
				'75%': { transform: 'translateX(2px)' }
			},
			'explosion': {
				'0%': { transform: 'scale(1)', opacity: '1' },
				'50%': { transform: 'scale(1.5)', opacity: '0.5' },
				'100%': { transform: 'scale(2)', opacity: '0' }
			}
		},
		animation: {
			'accordion-down': 'accordion-down 0.2s ease-out',
			'accordion-up': 'accordion-up 0.2s ease-out',
			'piece-drop': 'piece-drop 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
			'board-shake': 'board-shake 0.1s ease-in-out',
			'particle-fly': 'particle-fly 0.4s ease-out forwards',
			'pulse-glow': 'pulse-glow 1.5s ease-in-out infinite',
			'warning-shake': 'warning-shake 0.1s ease-in-out infinite',
			'explosion': 'explosion 0.5s ease-out forwards'
		},
		boxShadow: {
			'pixel': 'var(--pixel-shadow)',
			'pixel-sm': 'var(--pixel-shadow-sm)',
			'pixel-hover': 'var(--pixel-shadow-hover)'
		},
		fontFamily: {
			pixel: ['"Press Start 2P"', 'cursive'],
			retro: ['"VT323"', 'monospace'],
			sans: ['ui-sans-serif', 'system-ui', 'sans-serif'],
			mono: ['ui-monospace', 'monospace']
		}
	}
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
