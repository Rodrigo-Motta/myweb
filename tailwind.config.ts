
import type { Config } from "tailwindcss";

export default {
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	theme: {
		extend: {
			fontFamily: {
				serif: ['Newsreader', 'Georgia', 'serif'],
				sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
			},
			colors: {
				paper: '#FAF9F6',
				surface: '#FFFFFF',
				subtle: '#F3F1EC',
				border: '#E7E4DD',
				ink: {
					DEFAULT: '#1A1917',
					muted: '#5A5650',
					faint: '#8A847C',
				},
				accent: {
					DEFAULT: '#2D4A5E',
					soft: '#EEF3F6',
				},
			},
		}
	},
	plugins: [],
} satisfies Config;
