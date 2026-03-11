/** @type {import('tailwindcss').Config} */
export default {
	darkMode: "class",
	content: ["./index.html", "./src/**/*.{vue,js,ts}"],
	theme: {
		extend: {
			colors: {
				primary: {
					DEFAULT: "#4F46E5", // Indigo-600
					light: "#818CF8", // Indigo-400
					dark: "#3730A3", // Indigo-800
				},
				secondary: "#10B981", // Emerald-500
				accent: "#F59E0B", // Amber-500
				dark: {
					DEFAULT: "#0F172A", // Slate-900 (modern dark mode)
					lighter: "#1E293B", // Slate-800
					card: "#0B1120", // Deeper slate for glassmorphism
				},
				brand: {
					gradientStart: "#4F46E5",
					gradientEnd: "#9333EA", // Purple-600
				}
			},
			fontFamily: {
				display: ["Poppins", "sans-serif"],
				body: ["Inter", "sans-serif"],
			},
			keyframes: {
				fadeInUp: {
					"0%": { opacity: "0", transform: "translateY(30px)" },
					"100%": { opacity: "1", transform: "translateY(0)" },
				},
				blurReveal: {
					"0%": { opacity: "0", filter: "blur(10px)", transform: "scale(0.95)" },
					"100%": { opacity: "1", filter: "blur(0)", transform: "scale(1)" },
				},
				float: {
					"0%, 100%": { transform: "translateY(0)" },
					"50%": { transform: "translateY(-15px)" },
				},
				glowPulse: {
					"0%, 100%": { opacity: "0.5", transform: "scale(1)" },
					"50%": { opacity: "0.8", transform: "scale(1.05)" },
				},
				slideRight: {
					"0%": { opacity: "0", transform: "translateX(-20px)" },
					"100%": { opacity: "1", transform: "translateX(0)" },
				}
			},
			animation: {
				fadeInUp: "fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
				blurReveal: "blurReveal 1s cubic-bezier(0.16, 1, 0.3, 1) forwards",
				float: "float 6s ease-in-out infinite",
				glowPulse: "glowPulse 4s ease-in-out infinite",
				slideRight: "slideRight 0.5s ease-out forwards",
			},
			backgroundImage: {
				"gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
				"hero-glow": "conic-gradient(from 180deg at 50% 50%, #4F46E5 0deg, #9333EA 180deg, #4F46E5 360deg)",
			}
		},
	},
	plugins: [],
};
