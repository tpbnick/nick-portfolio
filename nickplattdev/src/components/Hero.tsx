import { useEffect, useRef, useState } from "react";
import { CONTACT, SOCIAL_LINKS } from "../constants";
import { CheckIcon, CopyIcon, FileIcon, GitHubIcon } from "./Icons";
import ParticleLogo from "./ParticleLogo";
import Reveal from "./Reveal";

interface HeroProps {
	isDark: boolean;
	onOpenResume: () => void;
}

const Hero = ({ isDark, onOpenResume }: HeroProps) => {
	const [copied, setCopied] = useState(false);
	const copyTimerRef = useRef<number | null>(null);

	useEffect(() => {
		return () => {
			if (copyTimerRef.current !== null) {
				window.clearTimeout(copyTimerRef.current);
			}
		};
	}, []);

	const handleCopyEmail = async () => {
		try {
			await navigator.clipboard.writeText(CONTACT.email);
			setCopied(true);
			if (copyTimerRef.current !== null) {
				window.clearTimeout(copyTimerRef.current);
			}
			copyTimerRef.current = window.setTimeout(() => {
				copyTimerRef.current = null;
				setCopied(false);
			}, 1800);
		} catch {
			window.location.href = `mailto:${CONTACT.email}`;
		}
	};

	return (
		<header className="relative pt-14 sm:pt-20 pb-10 sm:pb-12 px-5 sm:px-8">
			<div className="max-w-[920px] mx-auto text-center">
				<ParticleLogo isDark={isDark} />

				<Reveal delay={60}>
					<h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[var(--ink-primary)] mt-1">
						{CONTACT.name}
					</h1>

					<p className="mt-3 font-mono text-xs sm:text-[13px] text-[var(--ink-muted)] tracking-tight flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
						<span>{CONTACT.location}</span>
						<span className="opacity-40">·</span>
						<span className="inline-flex items-center gap-1.5">
							<a
								href={`mailto:${CONTACT.email}`}
								className="hover:text-[var(--accent)] transition-colors"
								aria-label={`Send email to ${CONTACT.email}`}
							>
								{CONTACT.email}
							</a>
							<button
								type="button"
								onClick={handleCopyEmail}
								aria-label="Copy email address"
								title={copied ? "Copied!" : "Copy email"}
								className="text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
							>
								{copied ? (
									<CheckIcon className="w-3.5 h-3.5 text-[var(--accent-emerald)]" />
								) : (
									<CopyIcon className="w-3.5 h-3.5" />
								)}
							</button>
						</span>
					</p>
				</Reveal>

				<Reveal delay={140}>
					<p className="mt-8 text-[15.5px] sm:text-[17px] leading-[1.8] text-[var(--ink-secondary)] max-w-[820px] mx-auto text-pretty">
						Hi, I&apos;m a software engineer at{" "}
						<a
							href="https://eriasventures.com/"
							target="_blank"
							rel="noopener noreferrer"
							className="prose-link font-medium"
							aria-label="Visit Erias Ventures website (opens in new tab)"
						>
							Erias Ventures
						</a>{" "}
						with over a decade of experience across the Intelligence Community,
						building national security systems and supporting intelligence analysis.
						Before transitioning into software engineering, I served in the U.S. Marine
						Corps as an ELINT/All Source Analyst. I hold a B.S. in Computer Networking
						and Cybersecurity and an M.S. in Software Engineering from the University
						of Maryland Global Campus, and I especially enjoy frontend development with
						TypeScript and React. Feel free to reach out if you have any&nbsp;questions!
					</p>
				</Reveal>

				<Reveal delay={220}>
					<div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
						<button
							type="button"
							onClick={onOpenResume}
							className="obsidian-btn obsidian-btn-accent"
						>
							<FileIcon className="w-3.5 h-3.5" />
							<span>Resume</span>
						</button>

						<a
							href={CONTACT.github.url}
							target="_blank"
							rel="noopener noreferrer"
							className="obsidian-btn"
							aria-label="Visit Nick's GitHub profile (opens in new tab)"
						>
							<GitHubIcon className="w-4 h-4" />
							<span>GitHub</span>
						</a>

						<a
							href={SOCIAL_LINKS.docs}
							target="_blank"
							rel="noopener noreferrer"
							className="obsidian-btn"
						>
							<span>Docs</span>
						</a>

						<a
							href={SOCIAL_LINKS.photoAlbum}
							target="_blank"
							rel="noopener noreferrer"
							className="obsidian-btn"
						>
							<span>Photos</span>
						</a>
					</div>
				</Reveal>
			</div>
		</header>
	);
};

export default Hero;
