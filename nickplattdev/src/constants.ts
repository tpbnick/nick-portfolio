export const CONTACT = {
	name: "Nicholas Platt",
	email: "nick@nickplatt.dev",
	location: "Rancho Cucamonga, CA",
	github: {
		username: "tpbnick",
		url: "https://github.com/tpbnick",
	},
} as const;

export const SOCIAL_LINKS = {
	photoAlbum: "https://nicklyss.com",
	docs: "https://docs.nickplatt.dev",
} as const;

export interface NavSection {
	id: string;
	label: string;
}

export const NAV_SECTIONS: readonly NavSection[] = [
	{ id: "experience", label: "Experience" },
	{ id: "projects", label: "Projects" },
	{ id: "skills", label: "Skills" },
	{ id: "education", label: "Education" },
	{ id: "about", label: "About" },
	{ id: "contact", label: "Contact" },
] as const;
