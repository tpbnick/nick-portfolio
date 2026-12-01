import { SunIcon, MoonIcon } from "./Icons";

interface ThemeToggleProps {
	isDark: boolean;
	onToggle: () => void;
}

const ThemeToggle = ({ isDark, onToggle }: ThemeToggleProps) => (
	<button
		type="button"
		onClick={onToggle}
		className="obsidian-btn p-2.5 rounded-full"
		aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
		title={isDark ? "Switch to light theme" : "Switch to dark theme"}
	>
		{isDark ? (
			<SunIcon className="w-4 h-4 text-[var(--ink-secondary)]" />
		) : (
			<MoonIcon className="w-4 h-4 text-[var(--ink-secondary)]" />
		)}
	</button>
);

export default ThemeToggle;
