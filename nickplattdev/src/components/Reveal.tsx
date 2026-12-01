import { ReactNode, useEffect, useRef, useState } from "react";

interface RevealProps {
	children: ReactNode;
	delay?: number;
	className?: string;
}

const Reveal = ({ children, delay = 0, className = "" }: RevealProps) => {
	const ref = useRef<HTMLDivElement | null>(null);
	const [isVisible, setIsVisible] = useState(
		() => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
	);

	useEffect(() => {
		if (isVisible) return;
		const el = ref.current;
		if (!el) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setIsVisible(true);
					observer.unobserve(el);
				}
			},
			{ threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
		);

		observer.observe(el);
		return () => observer.disconnect();
	}, [isVisible]);

	return (
		<div
			ref={ref}
			style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
			className={`reveal-block ${isVisible ? "is-visible" : ""} ${className}`}
		>
			{children}
		</div>
	);
};

export default Reveal;
