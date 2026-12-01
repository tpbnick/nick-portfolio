import { useCallback, useEffect, useRef, useState } from "react";
import { NAV_SECTIONS } from "../constants";

const SectionDock = () => {
	const dockRef = useRef<HTMLDivElement | null>(null);
	const lockedIdRef = useRef<string | null>(null);
	const lockTimerRef = useRef<number | null>(null);

	const [activeId, setActiveId] = useState<string>("");
	const [isStuck, setIsStuck] = useState(false);

	const clearLock = useCallback(() => {
		lockedIdRef.current = null;
		if (lockTimerRef.current !== null) {
			window.clearTimeout(lockTimerRef.current);
			lockTimerRef.current = null;
		}
	}, []);

	const handleLinkClick = useCallback(
		(id: string) => {
			clearLock();
			lockedIdRef.current = id;
			setActiveId(id);
			lockTimerRef.current = window.setTimeout(() => {
				lockedIdRef.current = null;
				lockTimerRef.current = null;
			}, 900);
		},
		[clearLock],
	);

	useEffect(() => {
		const ids = NAV_SECTIONS.map((s) => s.id);
		let rafId = 0;
		let ticking = false;

		const update = () => {
			ticking = false;

			const dock = dockRef.current;
			if (dock) {
				const stickyThreshold = window.innerWidth >= 768 ? 17 : 1;
				setIsStuck(dock.getBoundingClientRect().top <= stickyThreshold);
			}

			if (lockedIdRef.current) {
				const targetEl = document.getElementById(lockedIdRef.current);
				const expectedTop = window.innerWidth >= 640 ? 88 : 104;
				const atBottom =
					window.scrollY + window.innerHeight >=
					document.documentElement.scrollHeight - 40;
				if (
					!targetEl ||
					Math.abs(targetEl.getBoundingClientRect().top - expectedTop) < 28 ||
					atBottom
				) {
					clearLock();
				} else {
					return;
				}
			}

			if (window.scrollY < 160) {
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

			const triggerOffset = window.innerWidth >= 640 ? 200 : 220;
			let current = "";
			for (const id of ids) {
				const el = document.getElementById(id);
				if (!el) continue;
				if (el.getBoundingClientRect().top <= triggerOffset) {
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
		window.addEventListener("wheel", clearLock, { passive: true });
		window.addEventListener("touchstart", clearLock, { passive: true });
		window.addEventListener("scrollend", clearLock, { passive: true });
		return () => {
			clearLock();
			window.cancelAnimationFrame(rafId);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			window.removeEventListener("wheel", clearLock);
			window.removeEventListener("touchstart", clearLock);
			window.removeEventListener("scrollend", clearLock);
		};
	}, [clearLock]);

	return (
		<div
			ref={dockRef}
			className="sticky top-0 md:top-4 z-40 md:px-8 mb-14 sm:mb-20 flex justify-center pointer-events-none"
		>
			<nav
				aria-label="Section navigation"
				className={`pointer-events-auto w-full md:w-auto max-w-full rounded-none md:rounded-full border-y md:border backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-200 ${
					isStuck
						? "bg-[color-mix(in_srgb,var(--bg-elevated)_88%,transparent)] border-[var(--border-strong)] border-t-transparent md:border-t-[var(--border-strong)] shadow-[var(--shadow-soft)] md:shadow-[var(--shadow-hover)]"
						: "bg-[color-mix(in_srgb,var(--bg-elevated)_94%,transparent)] border-[var(--border-hairline)] md:shadow-[var(--shadow-soft)]"
				}`}
			>
				<div className="grid grid-cols-3 sm:flex sm:items-center sm:justify-center gap-1 px-3 py-1.5 sm:py-2 md:p-1.5">
					{NAV_SECTIONS.map((section) => {
						const isActive = activeId === section.id;
						return (
							<a
								key={section.id}
								href={`#${section.id}`}
								onClick={() => handleLinkClick(section.id)}
								aria-current={isActive ? "location" : undefined}
								className={`group inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3.5 md:px-4 py-2 rounded-lg sm:rounded-full text-xs sm:text-[13px] font-medium whitespace-nowrap select-none transition-colors duration-150 ${
									isActive
										? "bg-[var(--accent-tint)] text-[var(--accent)] shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_35%,transparent)]"
										: "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-hover)]"
								}`}
							>
								<span
									aria-hidden="true"
									className={`font-mono text-[11px] transition-colors duration-150 ${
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
				</div>
			</nav>
		</div>
	);
};

export default SectionDock;
