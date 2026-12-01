import { useState } from "react";
import { CONTACT } from "../constants";
import { ArrowUpIcon } from "./Icons";

const formatDate = (dateStr: string) =>
	new Date(dateStr).toLocaleDateString("en-US", {
		year: "numeric",
		month: "long",
		day: "numeric",
	});

const Footer = () => {
	const [commitInfo] = useState(() => {
		const commitHash = import.meta.env.VITE_COMMIT_HASH as string | undefined;
		const buildDate = import.meta.env.VITE_BUILD_DATE as string | undefined;
		if (commitHash && commitHash !== "main" && buildDate) {
			return { hash: commitHash, date: formatDate(buildDate) };
		}
		return { hash: "dev", date: formatDate(new Date().toISOString()) };
	});

	return (
		<footer className="px-5 sm:px-8 pb-14">
			<div className="max-w-[920px] mx-auto pt-8 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--ink-muted)]">
				<p className="font-mono text-center sm:text-left">
					This portfolio was last updated on {commitInfo.date} ·{" "}
					{commitInfo.hash === "dev" ? (
						<span className="text-[var(--accent-amber)]">dev mode</span>
					) : (
						<a
							href={`${CONTACT.github.url}/nick-portfolio/commit/${commitInfo.hash}`}
							target="_blank"
							rel="noopener noreferrer"
							className="prose-link"
						>
							{commitInfo.hash.substring(0, 7)}
						</a>
					)}
				</p>

				<a href="#top" className="obsidian-btn text-xs py-1.5 px-3.5">
					<ArrowUpIcon className="w-3 h-3" />
					<span>Top</span>
				</a>
			</div>
		</footer>
	);
};

export default Footer;
