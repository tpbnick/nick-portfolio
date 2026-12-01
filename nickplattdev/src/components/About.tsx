import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import { SOCIAL_LINKS } from "../constants";
import Reveal from "./Reveal";

import Image1 from "../assets/nicklyss.webp";
import Image2 from "../assets/nick.webp";
import Image3 from "../assets/pup.webp";

interface GalleryImage {
	src: string;
	alt: string;
	caption: string;
	spanClass: string;
	aspectClass: string;
	objectPos: string;
}

const images: GalleryImage[] = [
	{
		src: Image1,
		alt: "Nick and his wife Alyssa outdoors",
		caption: "Nick & Lyss",
		spanClass: "",
		aspectClass: "aspect-[4/5]",
		objectPos: "object-[center_20%]",
	},
	{
		src: Image2,
		alt: "Nick at the summit of Mt. Whitney holding the 14,505 ft sign",
		caption: "Mt. Whitney · 14,505 ft",
		spanClass: "",
		aspectClass: "aspect-[4/5]",
		objectPos: "object-[center_35%]",
	},
	{
		src: Image3,
		alt: "Nick's border collie sitting on a wooden dock by a lake",
		caption: "Lake day with the pup",
		spanClass: "sm:col-span-2",
		aspectClass: "aspect-[16/10]",
		objectPos: "object-center",
	},
];

const About = () => (
	<section id="about" aria-label="About" className="max-w-[920px] mx-auto">
		<Reveal>
			<div className="flex items-baseline justify-between gap-4 pb-6 mb-8 border-b border-[var(--border-hairline)]">
				<h2 className="text-2xl sm:text-[26px] font-semibold tracking-[-0.025em] text-[var(--ink-primary)]">
					About
				</h2>
				<a
					href={SOCIAL_LINKS.photoAlbum}
					target="_blank"
					rel="noopener noreferrer"
					className="font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors"
				>
					nicklyss.com ↗
				</a>
			</div>
		</Reveal>

		<div className="space-y-10">
			<Reveal delay={60}>
				<p className="text-[15px] sm:text-[16px] leading-[1.8] text-[var(--ink-secondary)] text-pretty">
					Hi, my name is Nick Platt. I am a software engineer at Erias Ventures,
					building full-stack web applications and cloud infrastructure for national
					security systems. My education includes a BS in Computer Networking and
					Cybersecurity and an MS in Software Engineering, both from the University
					of Maryland Global Campus. Most of my engineering work centers around
					TypeScript, React, Python, Docker, Kubernetes, and AWS. Outside of work, I
					enjoy watching European soccer (Go Bayern!), road biking, hiking, gaming,
					and spending time with my wife and pup. If you have any questions, please
					feel free to reach out below. I also created an{" "}
					<a
						href={SOCIAL_LINKS.photoAlbum}
						target="_blank"
						rel="noopener noreferrer"
						className="prose-link"
					>
						online photo album
					</a>{" "}
					if you want to see some of our recent trips and&nbsp;adventures.
				</p>
			</Reveal>

			<PhotoProvider>
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
					{images.map((image, idx) => (
						<Reveal key={image.alt} delay={idx * 80} className={image.spanClass}>
							<figure className="space-y-2.5">
								<div className="media-frame">
									<PhotoView src={image.src}>
										<button
											type="button"
											aria-label={`View larger photo: ${image.alt}`}
											className={`group relative block w-full overflow-hidden rounded-[inherit] cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-inset ${image.aspectClass}`}
										>
											<img
												src={image.src}
												alt={image.alt}
												loading="lazy"
												decoding="async"
												className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${image.objectPos}`}
											/>
										</button>
									</PhotoView>
								</div>
								<figcaption className="px-1 font-mono text-[11px] text-[var(--ink-muted)] flex items-center justify-between">
									<span>{image.caption}</span>
								</figcaption>
							</figure>
						</Reveal>
					))}
				</div>
			</PhotoProvider>
		</div>
	</section>
);

export default About;
