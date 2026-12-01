import Reveal from "./Reveal";

interface Job {
	id: number;
	title: string;
	company: string;
	period: string;
	responsibilities: string[];
}

const jobs: Job[] = [
	{
		id: 1,
		title: "Software Engineer",
		company: "Erias Ventures",
		period: "July 2022 – Present",
		responsibilities: [
			"Developed and maintained full-stack web applications in Agile teams using Python (FastAPI), React/TypeScript, Docker, and AWS, owning features end-to-end from API design to UI implementation.",
			"Designed and deployed cloud infrastructure on AWS using EC2, S3, ECR, CloudFormation, and Secrets Manager.",
			"Built and maintained CI/CD pipelines (GitHub, Jenkins), adding automated checks for unit tests and code formatting compliance.",
			"Designed and executed automated test suites (unit, acceptance, E2E) using Pytest, Jest, and Selenium, maintaining ≥95% coverage.",
			"Diagnosed and resolved defects through root-cause analysis and debugging, improving system stability and maintainability.",
			"Managed source control across GitHub and GitLab, performing code reviews and merging pull requests.",
			"Implemented documentation-as-code practices and maintained developer/user documentation and architecture diagrams using Sphinx, LaTeX, and Markdown.",
			"Delivered technical briefings and live demonstrations to senior leadership on new features and system capabilities.",
		],
	},
	{
		id: 2,
		title: "Software Engineer",
		company: "Boeing Intelligence & Analytics (BI&A)",
		period: "May 2021 – July 2022",
		responsibilities: [
			"Developed and maintained web applications using Java, AngularJS, JavaScript, MongoDB, and Maven in an Agile environment.",
			"Enhanced UI/UX while ensuring compliance with Section 508 accessibility standards.",
			"Designed and executed automated test suites (JUnit, Selenium) to validate functionality and release readiness.",
			"Produced interactive Swagger documentation to support external system integration.",
			"Managed source code with Git and tracked defects, enhancements, and tasks in JIRA.",
			"Collaborated directly with customers to gather requirements and deliver new features and bug fixes.",
			"Provided technical support to end users and developers, answering feature and integration questions via help desk channels.",
			"Diagnosed and resolved user issues using internal backend tools, restoring functionality and minimizing downtime.",
		],
	},
	{
		id: 3,
		title: "Technical Writer III / Systems Engineer",
		company: "Boeing Intelligence & Analytics (BI&A)",
		period: "August 2018 – May 2021",
		responsibilities: [
			"Authored and maintained 2,000+ pages of technical documentation in Confluence, covering system capabilities, procedures, and troubleshooting.",
			"Partnered with developers to document new features, workflows, and operational guidance.",
			"Produced training materials ranging from introductory guides to advanced user workflows.",
			"Tested pre-release features, validated functionality, and reported defects to engineering teams.",
			"Provided Tier 1–2 technical support via chat, email, and phone, resolving user issues with internal backend tools.",
			"Managed user requests and incidents by creating and tracking tickets in JIRA, including bug reports and feature requests.",
			"Supported proposal development for multimillion-dollar contracts, ensuring grammar, style, and compliance requirements.",
		],
	},
	{
		id: 4,
		title: "All Source/ELINT Analyst",
		company: "United States Marine Corps (USMC)",
		period: "August 2013 – August 2018",
		responsibilities: [
			"Delivered full electromagnetic spectrum reporting of target electromagnetic space to enable combatant commanders to develop operational course of action as part of the E-Space Analysis Center program.",
			"Successfully briefed, deploying units and interested offices, the capabilities offered by the E-Space Analysis Center.",
			"Efficiently arranged and participated in the analysis, processing, and distribution of strategic and tactical intelligence.",
			"Created detailed analytic products including radio spectrum analysis and GSM network intelligence that enabled various tactical actions including target exploitation, SIGINT mission support, and force protection measures.",
			"Worked closely with customers, tailoring reports to meet their standards and requirements.",
			"Completed and collaborated on over 200 serialized reports, utilizing multiple secure databases and tools while maintaining 100% compliance.",
			"Enforced Quality Control (QC) on over 200 serialized reports to ensure all reporting contains reliable and accurate intelligence.",
			"Worked directly with many outside organizations in the Intelligence Community (IC), maintaining constant open contact and facilitating work to their needs/requests.",
		],
	},
];

const Experience = () => (
	<section id="experience" aria-label="Experience" className="max-w-[920px] mx-auto">
		<Reveal>
			<div className="pb-6 border-b border-[var(--border-hairline)]">
				<h2 className="text-2xl sm:text-[26px] font-semibold tracking-[-0.025em] text-[var(--ink-primary)]">
					Experience
				</h2>
			</div>
		</Reveal>

		<div className="divide-y divide-[var(--border-hairline)]">
			{jobs.map((job, idx) => {
				const isFirst = idx === 0;
				const isLast = idx === jobs.length - 1;
				return (
					<Reveal key={job.id} delay={idx * 60}>
						<article
							className={`${isFirst ? "pt-9" : "pt-11 sm:pt-12"} ${
								isLast ? "pb-2" : "pb-11 sm:pb-12"
							}`}
						>
						<div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
							<div>
								<h3 className="text-lg sm:text-[19px] font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
									{job.title}
								</h3>
								<p className="text-sm font-medium text-[var(--accent)] mt-0.5">
									{job.company}
								</p>
							</div>
							<span className="font-mono text-xs tabular-nums text-[var(--ink-muted)] shrink-0">
								{job.period}
							</span>
						</div>

						<ul className="mt-5 space-y-2.5 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[var(--ink-secondary)]">
							{job.responsibilities.map((responsibility, i) => (
								<li key={i} className="flex items-start gap-3">
									<span
										aria-hidden="true"
										className="mt-[0.65rem] w-1 h-1 rounded-full bg-[var(--ink-muted)]/70 shrink-0"
									/>
									<span>{responsibility}</span>
								</li>
							))}
						</ul>
					</article>
				</Reveal>
				);
			})}
		</div>
	</section>
);

export default Experience;
