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
	life: number;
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
		const pointer = { x: -9999, y: -9999, active: false };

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

		const resetParticle = (p: Particle, initialSpread: boolean) => {
			const pt =
				normalizedPoints[Math.floor(Math.random() * normalizedPoints.length)];
			const baseX = currentLogoBox.offsetX + pt.nx * currentLogoBox.logoWidth;
			const baseY = currentLogoBox.offsetY + pt.ny * currentLogoBox.logoHeight;
			const jitterAngle = Math.random() * Math.PI * 2;
			const jitterDist = initialSpread ? Math.random() * 28 : 0;

			p.x = baseX + Math.cos(jitterAngle) * jitterDist;
			p.y = baseY + Math.sin(jitterAngle) * jitterDist;
			p.baseX = baseX;
			p.baseY = baseY;
			p.size = Math.random() * 1.15 + 0.95;
			p.phase = Math.random() * Math.PI * 2;
			p.driftSpeed = 0.007 + Math.random() * 0.008;
			p.restColorDark = pt.restColorDark;
			p.restColorLight = pt.restColorLight;
			p.scatterColorDark = pt.scatterColorDark;
			p.scatterColorLight = pt.scatterColorLight;
			p.life = initialSpread
				? Math.floor(Math.random() * 900 + 15)
				: Math.floor(Math.random() * 700 + 450);
		};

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

			normalizedPoints = points;
			offscreen.width = 0;
			offscreen.height = 0;
		};

		const refreshRect = () => {
			cachedRect = canvas.getBoundingClientRect();
		};

		const buildField = (initialSpread = false) => {
			if (normalizedPoints.length === 0) return;
			refreshRect();
			width = Math.max(1, Math.floor(cachedRect.width));
			height = Math.max(1, Math.floor(cachedRect.height));
			dpr = Math.min(window.devicePixelRatio || 1, 2);

			canvas.width = Math.floor(width * dpr);
			canvas.height = Math.floor(height * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

			const logoHeight = Math.min(height * 0.68, width * 0.44, 180);
			const logoWidth = logoHeight * logoAspect;
			const offsetX = (width - logoWidth) / 2;
			const offsetY = (height - logoHeight) / 2;
			currentLogoBox = { offsetX, offsetY, logoWidth, logoHeight };

			const targetCount = width < 520 ? 950 : 1600;
			particles = new Array<Particle>(targetCount);
			for (let i = 0; i < targetCount; i++) {
				const p: Particle = {
					x: 0,
					y: 0,
					baseX: 0,
					baseY: 0,
					size: 1,
					phase: 0,
					driftSpeed: 0.01,
					restColorDark: "",
					restColorLight: "",
					scatterColorDark: "",
					scatterColorLight: "",
					life: 100,
				};
				resetParticle(p, initialSpread);
				particles[i] = p;
			}
		};

		let frame = 0;

		const animate = () => {
			if (isDestroyed || !isInViewport || document.hidden) {
				isRunning = false;
				return;
			}
			frame += 1;
			ctx.clearRect(0, 0, width, height);

			const dark = isDarkRef.current;
			const radius = width < 520 ? 105 : 145;
			const maxPush = width < 520 ? 44 : 62;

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
					p.x += (targetX - p.x) * 0.09;
					p.y += (targetY - p.y) * 0.09;
					ctx.fillStyle = dark ? p.scatterColorDark : p.scatterColorLight;
				} else {
					const homeX = p.baseX + Math.cos(frame * p.driftSpeed + p.phase) * 1.15;
					const homeY = p.baseY + Math.sin(frame * p.driftSpeed * 0.85 + p.phase) * 1.15;
					p.x += (homeX - p.x) * 0.038;
					p.y += (homeY - p.y) * 0.038;
					ctx.fillStyle = dark ? p.restColorDark : p.restColorLight;
				}

				ctx.fillRect(p.x, p.y, p.size, p.size);

				p.life -= 1;
				if (p.life <= 0) {
					// Recycle in place — zero per-frame object or string allocations
					resetParticle(p, false);
				}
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
			rafId = window.requestAnimationFrame(animate);
		};

		const stopLoop = () => {
			isRunning = false;
			window.cancelAnimationFrame(rafId);
		};

		const updatePointerFromClient = (clientX: number, clientY: number) => {
			const x = clientX - cachedRect.left;
			const y = clientY - cachedRect.top;
			const margin = 90;
			if (
				x >= -margin &&
				x <= cachedRect.width + margin &&
				y >= -margin &&
				y <= cachedRect.height + margin
			) {
				pointer.x = x;
				pointer.y = y;
				pointer.active = true;
			} else {
				pointer.active = false;
			}
		};

		const onMouseMove = (e: MouseEvent) => {
			if (!isInViewport || document.hidden) return;
			updatePointerFromClient(e.clientX, e.clientY);
		};

		const onMouseLeave = () => {
			pointer.active = false;
		};

		const onTouchStart = (e: TouchEvent) => {
			if (e.touches.length > 0) {
				refreshRect();
				updatePointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
			}
		};

		const onTouchMove = (e: TouchEvent) => {
			if (e.touches.length > 0) {
				updatePointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
			}
		};

		const onTouchEnd = () => {
			pointer.active = false;
		};

		const onScroll = () => {
			if (isInViewport) refreshRect();
		};

		const onResize = () => {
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
				pointer.active = false;
				stopLoop();
			} else {
				refreshRect();
				startLoop();
			}
		};

		const observer = new IntersectionObserver(
			([entry]) => {
				isInViewport = entry.isIntersecting;
				if (isInViewport) {
					refreshRect();
					startLoop();
				} else {
					pointer.active = false;
					stopLoop();
				}
			},
			{ threshold: 0.01 },
		);
		observer.observe(canvas);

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

		window.addEventListener("resize", onResize);
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("mousemove", onMouseMove, { passive: true });
		document.addEventListener("mouseleave", onMouseLeave);
		document.addEventListener("visibilitychange", onVisibilityChange);
		canvas.addEventListener("touchstart", onTouchStart, { passive: true });
		canvas.addEventListener("touchmove", onTouchMove, { passive: true });
		canvas.addEventListener("touchend", onTouchEnd);

		return () => {
			isDestroyed = true;
			if (resizeTimerId !== null) window.clearTimeout(resizeTimerId);
			if (img) {
				img.onload = null;
				img.src = "";
				img = null;
			}
			stopLoop();
			observer.disconnect();
			window.removeEventListener("resize", onResize);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("mousemove", onMouseMove);
			document.removeEventListener("mouseleave", onMouseLeave);
			document.removeEventListener("visibilitychange", onVisibilityChange);
			canvas.removeEventListener("touchstart", onTouchStart);
			canvas.removeEventListener("touchmove", onTouchMove);
			canvas.removeEventListener("touchend", onTouchEnd);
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
				className="w-full h-full block cursor-crosshair"
				aria-label="Interactive particle logo for Nicholas Platt"
			/>
		</div>
	);
};

export default ParticleLogo;
