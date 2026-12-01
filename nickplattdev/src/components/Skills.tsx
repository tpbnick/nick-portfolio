import { CONTACT, SOCIAL_LINKS } from "../constants";
import Reveal from "./Reveal";

const STACK_LINES = [
	{
		prefix: "$",
		label: "languages",
		accent: "var(--accent-emerald)",
		items: "Python, TypeScript, JavaScript, Java, SQL, HTML/CSS",
	},
	{
		prefix: ">",
		label: "frameworks",
		accent: "var(--accent)",
		items: "React, SvelteKit, FastAPI, Node.js, Express, Vite, TailwindCSS",
	},
	{
		prefix: ">",
		label: "cloud",
		accent: "var(--accent-amber)",
		items: "AWS (EC2, S3, ECR, CloudFormation, Secrets Manager)",
	},
	{
		prefix: ">",
		label: "tooling",
		accent: "var(--accent)",
		items: "Docker, Kubernetes, Helm, GitHub Actions, GitLab, Jenkins, Jira/Confluence",
	},
	{
		prefix: ">",
		label: "testing",
		accent: "var(--accent-emerald)",
		items: "Pytest, Jest, Vitest, Selenium, JUnit",
	},
	{
		prefix: ">",
		label: "data & docs",
		accent: "var(--ink-muted)",
		items: "SQLite, MongoDB, MKDocs, Sphinx, LaTeX, Markdown",
	},
] as const;

const Skills = () => (
	<section id="skills" aria-label="Skills" className="max-w-[920px] mx-auto">
		<Reveal>
			<div className="pb-6 mb-8 border-b border-[var(--border-hairline)]">
				<h2 className="text-2xl sm:text-[26px] font-semibold tracking-[-0.025em] text-[var(--ink-primary)]">
					Skills
				</h2>
			</div>
		</Reveal>

		<div className="space-y-8">
			<Reveal delay={60}>
				<p className="text-[15px] sm:text-[16px] leading-[1.8] text-[var(--ink-secondary)] text-pretty">
					My primary focus is full-stack web development with TypeScript, React,
					Python, Docker, and AWS, alongside automated testing, CI/CD, and
					containerized deployments. Outside of work, I build and maintain personal
					projects including{" "}
					<a
						href={`${CONTACT.github.url}/simple-wiki`}
						target="_blank"
						rel="noopener noreferrer"
						className="prose-link"
					>
						Simple-Wiki
					</a>
					,{" "}
					<a
						href={`${CONTACT.github.url}/new-tab-plus`}
						target="_blank"
						rel="noopener noreferrer"
						className="prose-link"
					>
						New Tab Plus
					</a>
					, and my{" "}
					<a
						href={SOCIAL_LINKS.docs}
						target="_blank"
						rel="noopener noreferrer"
						className="prose-link"
					>
						technical notes&nbsp;site
					</a>
					.
				</p>
			</Reveal>

			{/* Clean Obsidian-styled matte code block */}
			<Reveal delay={120}>
				<div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)] shadow-[var(--shadow-soft)] overflow-hidden">
					<div className="px-5 py-3 border-b border-[var(--border-hairline)] flex items-center justify-between">
						<div className="flex items-center gap-1.5" aria-hidden="true">
							<span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
							<span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
							<span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
						</div>
						<span className="font-mono text-[11px] text-[var(--ink-muted)]">
							stack.sh
						</span>
					</div>

					<div className="p-5 sm:p-6 font-mono text-xs sm:text-[13.5px] leading-7 space-y-2 overflow-x-auto">
						{STACK_LINES.map((line) => (
							<div key={line.label} className="flex items-baseline gap-3">
								<span
									className="select-none shrink-0 font-medium"
									style={{ color: line.accent }}
								>
									{line.prefix}
								</span>
								<span className="text-[var(--ink-muted)] shrink-0 w-28 hidden sm:inline">
									{line.label}
								</span>
								<code className="text-[var(--ink-primary)]">{line.items}</code>
							</div>
						))}
					</div>
				</div>
			</Reveal>
		</div>
	</section>
);

export default Skills;
