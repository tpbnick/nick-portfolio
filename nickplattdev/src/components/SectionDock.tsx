import { useEffect, useRef, useState } from "react";
import { NAV_SECTIONS } from "../constants";

const SectionDock = () => {
	const dockRef = useRef<HTMLDivElement | null>(null);
	const [activeId, setActiveId] = useState<string>("");
	const [isStuck, setIsStuck] = useState(false);

	useEffect(() => {
		const ids = NAV_SECTIONS.map((s) => s.id);
		let rafId = 0;
		let ticking = false;

		const update = () => {
			ticking = false;

			const dock = dockRef.current;
			if (dock) {
				setIsStuck(dock.getBoundingClientRect().top <= 17);
			}

			if (window.scrollY < 260) {
				setActiveId("");
				return;
			}

			if (
				window.scrollY + window.innerHeight >=
				document.documentElement.scrollHeight - 40
			) {
				setActiveId(ids[ids.length - 1]);
				return;
			}

			let current = "";
			for (const id of ids) {
				const el = document.getElementById(id);
				if (!el) continue;
				if (el.getBoundingClientRect().top <= 200) {
					current = id;
				}
			}
			setActiveId(current);
		};

		const onScroll = () => {
			if (ticking) return;
			ticking = true;
			rafId = window.requestAnimationFrame(update);
		};

		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll, { passive: true });
		return () => {
			window.cancelAnimationFrame(rafId);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, []);

	return (
		<div
			ref={dockRef}
			className="sticky top-4 z-40 pl-4 pr-16 md:px-8 mb-14 sm:mb-20 flex justify-center pointer-events-none"
		>
			<nav
				aria-label="Section navigation"
				className={`pointer-events-auto inline-flex items-center gap-1 p-1.5 rounded-full border backdrop-blur-md max-w-full overflow-x-auto transition-all duration-300 ${
					isStuck
						? "bg-[color-mix(in_srgb,var(--bg-elevated)_88%,transparent)] border-[var(--border-strong)] shadow-[var(--shadow-hover)]"
						: "bg-[color-mix(in_srgb,var(--bg-elevated)_94%,transparent)] border-[var(--border-hairline)] shadow-[var(--shadow-soft)]"
				}`}
			>
				{NAV_SECTIONS.map((section) => {
					const isActive = activeId === section.id;
					return (
						<a
							key={section.id}
							href={`#${section.id}`}
							aria-current={isActive ? "location" : undefined}
							className={`group shrink-0 inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-all duration-200 ${
								isActive
									? "bg-[var(--accent-tint)] text-[var(--accent)] shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_35%,transparent)]"
									: "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-hover)]"
							}`}
						>
							<span
								aria-hidden="true"
								className={`font-mono text-[11px] transition-colors duration-200 ${
									isActive
										? "text-[var(--accent)]"
										: "text-[var(--ink-muted)]/60 group-hover:text-[var(--accent)]"
								}`}
							>
								#
							</span>
							<span>{section.label}</span>
						</a>
					);
				})}
			</nav>
		</div>
	);
};

export default SectionDock;
