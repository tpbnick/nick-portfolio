import { useState, useEffect, useCallback, useRef } from "react";

export type Theme = "obsidian-dark" | "obsidian-light";

const STORAGE_KEY = "portfolio-theme";

const getInitialTheme = (): Theme => {
	try {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (saved === "obsidian-dark" || saved === "obsidian-light") return saved;
		return window.matchMedia("(prefers-color-scheme: dark)").matches
			? "obsidian-dark"
			: "obsidian-light";
	} catch {
		return "obsidian-dark";
	}
};

const applyThemeToDocument = (theme: Theme) => {
	document.documentElement.setAttribute("data-theme", theme);
	const meta = document.querySelector('meta[name="theme-color"]');
	if (meta) {
		meta.setAttribute("content", theme === "obsidian-dark" ? "#16161a" : "#ffffff");
	}
};

export const useTheme = () => {
	const [theme, setTheme] = useState<Theme>(getInitialTheme);
	const themeRef = useRef<Theme>(theme);
	const transitionTimerRef = useRef<number | null>(null);

	useEffect(() => {
		themeRef.current = theme;
		applyThemeToDocument(theme);
	}, [theme]);

	useEffect(() => {
		return () => {
			if (transitionTimerRef.current !== null) {
				window.clearTimeout(transitionTimerRef.current);
				document.documentElement.classList.remove("theme-transitioning");
			}
		};
	}, []);

	const toggleTheme = useCallback(() => {
		const next: Theme =
			themeRef.current === "obsidian-dark" ? "obsidian-light" : "obsidian-dark";
		themeRef.current = next;

		document.documentElement.classList.add("theme-transitioning");
		applyThemeToDocument(next);
		try {
			localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// Ignore storage errors
		}

		if (transitionTimerRef.current !== null) {
			window.clearTimeout(transitionTimerRef.current);
		}
		transitionTimerRef.current = window.setTimeout(() => {
			transitionTimerRef.current = null;
			document.documentElement.classList.remove("theme-transitioning");
		}, 360);

		setTheme(next);
	}, []);

	return { isDark: theme === "obsidian-dark", toggleTheme };
};
