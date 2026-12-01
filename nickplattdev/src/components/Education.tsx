import { GraduationCapIcon } from "./Icons";
import Reveal from "./Reveal";
import BachelorsDiploma from "../assets/pdfs/Nicholas Platt Diploma Bachelors.pdf";
import MastersDiploma from "../assets/pdfs/Nicholas Platt Diploma Masters.pdf";

interface Degree {
	level: string;
	field: string;
	institution: string;
	period: string;
	gpa: string;
	pdf: string;
	pdfTitle: string;
}

const degrees: Degree[] = [
	{
		level: "Master of Science",
		field: "Software Engineering",
		institution: "University of Maryland Global Campus",
		period: "January 2021 – April 2023",
		gpa: "4.0",
		pdf: MastersDiploma,
		pdfTitle: "Master's Degree Diploma",
	},
	{
		level: "Bachelor of Science",
		field: "Computer Networking & Cybersecurity",
		institution: "University of Maryland Global Campus",
		period: "July 2017 – May 2020",
		gpa: "3.8",
		pdf: BachelorsDiploma,
		pdfTitle: "Bachelor's Degree Diploma",
	},
];

interface EducationProps {
	onOpenDiploma: (url: string, title: string) => void;
}

const Education = ({ onOpenDiploma }: EducationProps) => (
	<section id="education" aria-label="Education" className="max-w-[920px] mx-auto">
		<Reveal>
			<div className="pb-6 border-b border-[var(--border-hairline)]">
				<h2 className="text-2xl sm:text-[26px] font-semibold tracking-[-0.025em] text-[var(--ink-primary)]">
					Education
				</h2>
			</div>
		</Reveal>

		<div className="divide-y divide-[var(--border-hairline)]">
			{degrees.map((degree, idx) => (
				<Reveal key={degree.pdfTitle} delay={idx * 70}>
					<article className="py-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
						<div className="space-y-1">
							<div className="flex items-center gap-2.5 flex-wrap">
								<span className="font-mono text-xs text-[var(--accent)]">
									{degree.level}
								</span>
								<span className="text-[var(--ink-muted)] opacity-40">·</span>
								<span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
									GPA {degree.gpa}
								</span>
							</div>
							<h3 className="text-lg font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
								{degree.field}
							</h3>
							<p className="text-sm text-[var(--ink-secondary)]">
								{degree.institution}
							</p>
						</div>

						<div className="flex sm:flex-col items-center sm:items-end justify-between gap-2.5 shrink-0">
							<span className="font-mono text-xs tabular-nums text-[var(--ink-muted)]">
								{degree.period}
							</span>
							<button
								type="button"
								onClick={() => onOpenDiploma(degree.pdf, degree.pdfTitle)}
								className="obsidian-btn text-xs py-1.5 px-3.5"
							>
								<GraduationCapIcon className="w-3.5 h-3.5" />
								<span>View Diploma</span>
							</button>
						</div>
					</article>
				</Reveal>
			))}
		</div>
	</section>
);

export default Education;
