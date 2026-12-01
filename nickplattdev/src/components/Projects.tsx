import { CONTACT, SOCIAL_LINKS } from "../constants";
import { ExternalLinkIcon, GitHubIcon } from "./Icons";
import Reveal from "./Reveal";

import SimpleWikiImg from "../assets/simple-wiki.png";
import NewTabPlusImg from "../assets/new-tab-plus.png";
import ClaremontJobsImg from "../assets/claremontcollegejobs.png";
import TriviaDartImg from "../assets/triviadart.webp";
import DocsImg from "../assets/docs.webp";

interface Project {
	image: string;
	alt: string;
	name: string;
	url?: string;
	githubUrl: string;
	description: string;
	tags: string[];
}

const projects: Project[] = [
	{
		image: SimpleWikiImg,
		alt: "Simple-Wiki application screenshot",
		name: "Simple-Wiki",
		url: "https://tpbnick.github.io/simple-wiki/",
		githubUrl: `${CONTACT.github.url}/simple-wiki`,
		description:
			"Personal markdown wiki application with Wikipedia-like features, full-text search, revision history, and extensions",
		tags: ["SvelteKit", "TypeScript", "SQLite", "Docker"],
	},
	{
		image: NewTabPlusImg,
		alt: "New Tab Plus Chrome extension screenshot",
		name: "New Tab Plus",
		url: "https://tpbnick.github.io/new-tab-plus/",
		githubUrl: `${CONTACT.github.url}/new-tab-plus`,
		description:
			"Customizable, bookmarks-driven Chrome new tab page with widgets, themes, and a command palette",
		tags: ["TypeScript", "Vite", "Chrome Extension"],
	},
	{
		image: ClaremontJobsImg,
		alt: "Claremont College Jobs website screenshot",
		name: "Claremont College Jobs",
		url: "https://claremontcollegejobs.com/",
		githubUrl: `${CONTACT.github.url}/claremont-colleges-job-tracker`,
		description:
			"Aggregated job listings from all seven Claremont Colleges, updated every 8 hours from each college's Workday site",
		tags: ["JavaScript", "HTML/CSS", "GitHub Actions"],
	},
	{
		image: TriviaDartImg,
		alt: "TriviaDart application screenshot",
		name: "Trivia🎯",
		url: "https://triviadart.com",
		githubUrl: `${CONTACT.github.url}/TriviaDart`,
		description: "Trivia Web App",
		tags: ["React", "TypeScript", "TailwindCSS", "ExpressJS", "MongoDB"],
	},
	{
		image: DocsImg,
		alt: "Nick's Docs website screenshot",
		name: "Nick's Docs",
		url: SOCIAL_LINKS.docs,
		githubUrl: `${CONTACT.github.url}/docs`,
		description: "Programming notes website",
		tags: ["Markdown", "MKDocs"],
	},
];

const ProjectItem = ({
	image,
	alt,
	name,
	url,
	githubUrl,
	description,
	tags,
}: Project) => {
	const primaryUrl = url || githubUrl;
	const hasDistinctLiveUrl = Boolean(url && url !== githubUrl);

	return (
		<article className="flex flex-col gap-4">
			<div className="media-frame">
				<a
					href={primaryUrl}
					target="_blank"
					rel="noopener noreferrer"
					className="group relative block w-full overflow-hidden rounded-[inherit] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-inset"
					aria-label={`Open ${name}`}
				>
					<img
						src={image}
						alt={alt}
						loading="lazy"
						decoding="async"
						className="w-full aspect-[16/10] object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
					/>
				</a>
			</div>

			<div className="space-y-3 px-0.5">
				<div className="flex items-center justify-between gap-3">
					<h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
						<a
							href={primaryUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-[var(--accent)] transition-colors"
						>
							{name}
						</a>
					</h3>

					<div className="flex items-center gap-1.5 shrink-0">
						<a
							href={githubUrl}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={`View ${name} on GitHub`}
							title="View source on GitHub"
							className="p-2 rounded-full text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-hover)] transition-colors"
						>
							<GitHubIcon className="w-4 h-4" />
						</a>
						{hasDistinctLiveUrl && (
							<a
								href={url}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={`Open ${name} website`}
								title="Open website"
								className="p-2 rounded-full text-[var(--ink-muted)] hover:text-[var(--accent)] hover:bg-[var(--bg-hover)] transition-colors"
							>
								<ExternalLinkIcon className="w-3.5 h-3.5" />
							</a>
						)}
					</div>
				</div>

				<p className="text-[14.5px] sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
					{description}
				</p>

				<div className="flex flex-wrap gap-1.5 pt-1">
					{tags.map((tag) => (
						<span key={tag} className="meta-pill">
							{tag}
						</span>
					))}
				</div>
			</div>
		</article>
	);
};

const Projects = () => {
	const isOddCount = projects.length % 2 === 1;

	return (
		<section id="projects" aria-label="Projects" className="max-w-[1040px] mx-auto">
			<Reveal>
				<div className="flex items-baseline justify-between gap-4 pb-6 mb-10 border-b border-[var(--border-hairline)]">
					<h2 className="text-2xl sm:text-[26px] font-semibold tracking-[-0.025em] text-[var(--ink-primary)]">
						Projects
					</h2>
					<a
						href={CONTACT.github.url}
						target="_blank"
						rel="noopener noreferrer"
						className="font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors"
					>
						github.com/{CONTACT.github.username} ↗
					</a>
				</div>
			</Reveal>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-x-9 gap-y-12">
				{projects.map((project, idx) => {
					const isCenteredLast = isOddCount && idx === projects.length - 1;
					return (
						<Reveal
							key={project.name}
							delay={idx * 65}
							className={
								isCenteredLast
									? "md:col-span-2 md:w-[calc(50%-1.125rem)] md:mx-auto"
									: ""
							}
						>
							<ProjectItem {...project} />
						</Reveal>
					);
				})}
			</div>
		</section>
	);
};

export default Projects;
