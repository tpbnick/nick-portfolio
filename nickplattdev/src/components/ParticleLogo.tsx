import { useEffect, useRef, useState } from "react";
import NickAtom from "../assets/atom.webp";

interface ParticleLogoProps {
	isDark: boolean;
}

interface NormalizedPoint {
	nx: number;
	ny: number;
	restColorDark: string;
	restColorLight: string;
	scatterColorDark: string;
	scatterColorLight: string;
}

interface Particle {
	x: number;
	y: number;
	baseX: number;
	baseY: number;
	size: number;
	phase: number;
	driftSpeed: number;
	restColorDark: string;
	restColorLight: string;
	scatterColorDark: string;
	scatterColorLight: string;
}

const DARK_GRADIENT: readonly [number, readonly [number, number, number]][] = [
	[0, [124, 58, 237]],    // deep Obsidian purple
	[0.5, [168, 130, 255]], // signature amethyst (--accent)
	[1, [216, 180, 254]],   // soft lavender highlight
];

const LIGHT_GRADIENT: readonly [number, readonly [number, number, number]][] = [
	[0, [91, 33, 182]],     // deep violet
	[0.5, [112, 72, 232]],  // Obsidian light purple (--accent)
	[1, [168, 130, 255]],   // amethyst
];

const interpolateGradient = (
	t: number,
	stops: readonly [number, readonly [number, number, number]][],
) => {
	const clamped = Math.min(1, Math.max(0, t));
	const [start, end] =
		clamped < 0.5 ? [stops[0], stops[1]] : [stops[1], stops[2]];
	const ratio = (clamped - start[0]) / (end[0] - start[0]);
	const r = Math.round(start[1][0] + (end[1][0] - start[1][0]) * ratio);
	const g = Math.round(start[1][1] + (end[1][1] - start[1][1]) * ratio);
	const b = Math.round(start[1][2] + (end[1][2] - start[1][2]) * ratio);
	return `rgb(${r}, ${g}, ${b})`;
};

const shuffleInPlace = <T,>(arr: T[]) => {
	for (let i = arr.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		const tmp = arr[i];
		arr[i] = arr[j];
		arr[j] = tmp;
	}
};

const ParticleLogo = ({ isDark }: ParticleLogoProps) => {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);
	const isDarkRef = useRef(isDark);
	const [reducedMotion, setReducedMotion] = useState(
		() => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
	);

	useEffect(() => {
		isDarkRef.current = isDark;
	}, [isDark]);

	useEffect(() => {
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
		mq.addEventListener("change", onChange);
		return () => mq.removeEventListener("change", onChange);
	}, []);

	useEffect(() => {
		if (reducedMotion) return;
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		let rafId = 0;
		let resizeTimerId: number | null = null;
		let isDestroyed = false;
		let isInViewport = true;
		let isRunning = false;
		let lastTimestamp = 0;
		let simTime = 0;

		const pointer = {
			x: -9999,
			y: -9999,
			active: false,
			isTouch: false,
			touchId: null as number | null,
		};

		let width = 0;
		let height = 0;
		let dpr = 1;
		let logoAspect = 1;
		let normalizedPoints: NormalizedPoint[] = [];
		let particles: Particle[] = [];
		let cachedRect = canvas.getBoundingClientRect();
		let currentLogoBox = { offsetX: 0, offsetY: 0, logoWidth: 1, logoHeight: 1 };

		let img: HTMLImageElement | null = new Image();
		img.src = NickAtom;

		const sampleLogoOnce = (sourceImg: HTMLImageElement) => {
			logoAspect = sourceImg.naturalWidth / sourceImg.naturalHeight;
			const sampleH = 220;
			const sampleW = Math.max(1, Math.round(sampleH * logoAspect));

			const offscreen = document.createElement("canvas");
			offscreen.width = sampleW;
			offscreen.height = sampleH;
			const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
			if (!offCtx) return;

			offCtx.drawImage(sourceImg, 0, 0, sampleW, sampleH);
			const { data } = offCtx.getImageData(0, 0, sampleW, sampleH);

			let minLum = 255;
			let maxLum = 0;
			const step = 2;

			for (let y = 0; y < sampleH; y += step) {
				for (let x = 0; x < sampleW; x += step) {
					const idx = (y * sampleW + x) * 4;
					if (data[idx + 3] > 140) {
						const lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
						if (lum < minLum) minLum = lum;
						if (lum > maxLum) maxLum = lum;
					}
				}
			}

			const lumRange = Math.max(1, maxLum - minLum);
			const points: NormalizedPoint[] = [];

			for (let y = 0; y < sampleH; y += step) {
				for (let x = 0; x < sampleW; x += step) {
					const idx = (y * sampleW + x) * 4;
					if (data[idx + 3] > 140) {
						const lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
						const shade = (lum - minLum) / lumRange;
						const nx = x / sampleW;
						const vDark = Math.round(150 + shade * 100);
						const vLight = Math.round(28 + shade * 86);
						points.push({
							nx,
							ny: y / sampleH,
							restColorDark: `rgb(${vDark}, ${vDark}, ${Math.min(255, vDark + 8)})`,
							restColorLight: `rgb(${vLight}, ${vLight}, ${Math.min(255, vLight + 10)})`,
							scatterColorDark: interpolateGradient(nx, DARK_GRADIENT),
							scatterColorLight: interpolateGradient(nx, LIGHT_GRADIENT),
						});
					}
				}
			}

			shuffleInPlace(points);
			normalizedPoints = points;
			offscreen.width = 0;
			offscreen.height = 0;
		};

		const refreshRect = () => {
			cachedRect = canvas.getBoundingClientRect();
		};

		const clearPointer = () => {
			pointer.active = false;
			pointer.isTouch = false;
			pointer.touchId = null;
		};

		const buildField = (initialSpread = false) => {
			if (normalizedPoints.length === 0) return;
			refreshRect();
			const nextWidth = Math.max(1, Math.floor(cachedRect.width));
			const nextHeight = Math.max(1, Math.floor(cachedRect.height));
			const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

			// Ignore mobile browser URL-bar resize events that don't actually change canvas dimensions
			if (
				!initialSpread &&
				particles.length > 0 &&
				Math.abs(nextWidth - width) <= 1 &&
				Math.abs(nextHeight - height) <= 1 &&
				nextDpr === dpr
			) {
				return;
			}

			width = nextWidth;
			height = nextHeight;
			dpr = nextDpr;

			canvas.width = Math.floor(width * dpr);
			canvas.height = Math.floor(height * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

			const logoHeight = Math.min(height * 0.68, width * 0.44, 180);
			const logoWidth = logoHeight * logoAspect;
			const offsetX = (width - logoWidth) / 2;
			const offsetY = (height - logoHeight) / 2;
			currentLogoBox = { offsetX, offsetY, logoWidth, logoHeight };

			const targetCount = Math.min(
				normalizedPoints.length,
				width < 520 ? 1050 : 1600,
			);
			const stride = normalizedPoints.length / targetCount;

			particles = new Array<Particle>(targetCount);
			for (let i = 0; i < targetCount; i++) {
				const pt = normalizedPoints[Math.floor(i * stride)];
				const baseX = currentLogoBox.offsetX + pt.nx * currentLogoBox.logoWidth;
				const baseY = currentLogoBox.offsetY + pt.ny * currentLogoBox.logoHeight;
				const jitterAngle = Math.random() * Math.PI * 2;
				const jitterDist = initialSpread ? Math.random() * 24 : 0;

				particles[i] = {
					x: baseX + Math.cos(jitterAngle) * jitterDist,
					y: baseY + Math.sin(jitterAngle) * jitterDist,
					baseX,
					baseY,
					size: Math.random() * 0.95 + 1.1,
					phase: Math.random() * Math.PI * 2,
					driftSpeed: 0.007 + Math.random() * 0.007,
					restColorDark: pt.restColorDark,
					restColorLight: pt.restColorLight,
					scatterColorDark: pt.scatterColorDark,
					scatterColorLight: pt.scatterColorLight,
				};
			}
		};

		const animate = (now: number) => {
			if (isDestroyed || !isInViewport || document.hidden) {
				isRunning = false;
				return;
			}

			const rawDt = lastTimestamp === 0 ? 1 : (now - lastTimestamp) / 16.6667;
			const dt = Math.min(Math.max(rawDt, 0.2), 2.5);
			lastTimestamp = now;
			simTime += dt;

			ctx.clearRect(0, 0, width, height);

			const dark = isDarkRef.current;
			const radius = width < 520 ? 96 : 145;
			const maxPush = Math.min(
				width < 520 ? 34 : 54,
				Math.max(18, currentLogoBox.offsetY - 4),
			);
			const pushLerp = 1 - Math.pow(1 - 0.09, dt);
			const homeLerp = 1 - Math.pow(1 - 0.042, dt);

			for (let i = 0; i < particles.length; i++) {
				const p = particles[i];
				const dx = pointer.x - p.x;
				const dy = pointer.y - p.y;
				const dist = Math.hypot(dx, dy);

				if (pointer.active && dist < radius) {
					const force = (radius - dist) / radius;
					const angle = Math.atan2(dy, dx);
					const targetX = p.baseX - Math.cos(angle) * force * maxPush;
					const targetY = p.baseY - Math.sin(angle) * force * maxPush;
					p.x += (targetX - p.x) * pushLerp;
					p.y += (targetY - p.y) * pushLerp;
					ctx.fillStyle = dark ? p.scatterColorDark : p.scatterColorLight;
				} else {
					const homeX = p.baseX + Math.cos(simTime * p.driftSpeed + p.phase) * 1.1;
					const homeY = p.baseY + Math.sin(simTime * p.driftSpeed * 0.85 + p.phase) * 1.1;
					p.x += (homeX - p.x) * homeLerp;
					p.y += (homeY - p.y) * homeLerp;
					ctx.fillStyle = dark ? p.restColorDark : p.restColorLight;
				}

				ctx.fillRect(p.x, p.y, p.size, p.size);
			}

			rafId = window.requestAnimationFrame(animate);
		};

		const startLoop = () => {
			if (
				isDestroyed ||
				isRunning ||
				!isInViewport ||
				document.hidden ||
				particles.length === 0
			) {
				return;
			}
			isRunning = true;
			lastTimestamp = 0;
			rafId = window.requestAnimationFrame(animate);
		};

		const stopLoop = () => {
			isRunning = false;
			lastTimestamp = 0;
			window.cancelAnimationFrame(rafId);
		};

		const updatePointerFromClient = (
			clientX: number,
			clientY: number,
			isTouch: boolean,
		) => {
			const x = clientX - cachedRect.left;
			const y = clientY - cachedRect.top;
			const margin = isTouch ? 24 : 90;
			if (
				x >= -margin &&
				x <= cachedRect.width + margin &&
				y >= -margin &&
				y <= cachedRect.height + margin
			) {
				pointer.x = x;
				pointer.y = y;
				pointer.active = true;
				pointer.isTouch = isTouch;
			} else if (!isTouch) {
				clearPointer();
			}
		};

		// Mouse / pen hover (ignores synthetic touch-derived mouse events)
		const onWindowPointerMove = (e: PointerEvent) => {
			if (e.pointerType === "touch" || !isInViewport || document.hidden) return;
			updatePointerFromClient(e.clientX, e.clientY, false);
		};

		// Touch interaction strictly scoped to active touch on canvas
		const onCanvasPointerDown = (e: PointerEvent) => {
			if (e.pointerType !== "touch" || !isInViewport || document.hidden) return;
			refreshRect();
			pointer.touchId = e.pointerId;
			updatePointerFromClient(e.clientX, e.clientY, true);
		};

		const onCanvasPointerMove = (e: PointerEvent) => {
			if (e.pointerType !== "touch" || pointer.touchId !== e.pointerId) return;
			updatePointerFromClient(e.clientX, e.clientY, true);
		};

		const onTouchRelease = (e: PointerEvent) => {
			if (e.pointerType === "touch" && pointer.touchId === e.pointerId) {
				clearPointer();
			}
		};

		const onMouseLeave = () => {
			if (!pointer.isTouch) clearPointer();
		};

		const onScroll = () => {
			if (pointer.isTouch) {
				clearPointer();
			}
			if (isInViewport) refreshRect();
		};

		const scheduleRebuild = () => {
			if (resizeTimerId !== null) window.clearTimeout(resizeTimerId);
			resizeTimerId = window.setTimeout(() => {
				resizeTimerId = null;
				if (isDestroyed) return;
				buildField(false);
				startLoop();
			}, 150);
		};

		const onVisibilityChange = () => {
			if (document.hidden) {
				clearPointer();
				stopLoop();
			} else {
				refreshRect();
				startLoop();
			}
		};

		const intersectionObserver = new IntersectionObserver(
			([entry]) => {
				isInViewport = entry.isIntersecting;
				if (isInViewport) {
					refreshRect();
					startLoop();
				} else {
					clearPointer();
					stopLoop();
				}
			},
			{ threshold: 0.01 },
		);
		intersectionObserver.observe(canvas);

		const resizeObserver =
			typeof ResizeObserver !== "undefined"
				? new ResizeObserver(scheduleRebuild)
				: null;
		resizeObserver?.observe(canvas);

		const start = () => {
			if (isDestroyed || !img) return;
			sampleLogoOnce(img);
			img.onload = null;
			img.src = "";
			img = null;
			buildField(true);
			startLoop();
		};

		if (img.complete && img.naturalWidth > 0) {
			start();
		} else {
			img.onload = start;
		}

		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("pointermove", onWindowPointerMove, { passive: true });
		window.addEventListener("pointerup", onTouchRelease, { passive: true });
		window.addEventListener("pointercancel", onTouchRelease, { passive: true });
		window.addEventListener("blur", clearPointer);
		document.addEventListener("mouseleave", onMouseLeave);
		document.addEventListener("visibilitychange", onVisibilityChange);
		canvas.addEventListener("pointerdown", onCanvasPointerDown, { passive: true });
		canvas.addEventListener("pointermove", onCanvasPointerMove, { passive: true });

		return () => {
			isDestroyed = true;
			if (resizeTimerId !== null) window.clearTimeout(resizeTimerId);
			if (img) {
				img.onload = null;
				img.src = "";
				img = null;
			}
			stopLoop();
			intersectionObserver.disconnect();
			resizeObserver?.disconnect();
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("pointermove", onWindowPointerMove);
			window.removeEventListener("pointerup", onTouchRelease);
			window.removeEventListener("pointercancel", onTouchRelease);
			window.removeEventListener("blur", clearPointer);
			document.removeEventListener("mouseleave", onMouseLeave);
			document.removeEventListener("visibilitychange", onVisibilityChange);
			canvas.removeEventListener("pointerdown", onCanvasPointerDown);
			canvas.removeEventListener("pointermove", onCanvasPointerMove);
		};
	}, [reducedMotion]);

	if (reducedMotion) {
		return (
			<div className="w-full max-w-[540px] h-[210px] sm:h-[250px] mx-auto flex items-center justify-center">
				<img
					src={NickAtom}
					alt="Nicholas Platt Logo"
					className="h-36 sm:h-44 w-auto object-contain"
				/>
			</div>
		);
	}

	return (
		<div className="w-full max-w-[560px] h-[230px] sm:h-[275px] mx-auto relative select-none">
			<canvas
				ref={canvasRef}
				style={{ WebkitTapHighlightColor: "transparent" }}
				className="w-full h-full block md:cursor-crosshair"
				aria-label="Interactive particle logo for Nicholas Platt"
			/>
		</div>
	);
};

export default ParticleLogo;
