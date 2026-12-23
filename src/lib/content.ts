// The home page content. These are the defaults; a saved section replaces its own.

export const LINK_KINDS = ['github', 'linkedin', 'link'] as const;

export type Content = {
	site: {
		name: string;
		description: string;
		links: { kind: (typeof LINK_KINDS)[number]; url: string }[];
	};
	hero: { heading: string; designation: string; resume: string };
	about: { heading: string; text: string; image: string };
	experience: {
		heading: string;
		jobs: { company: string; date: string; points: string[] }[];
		toolsHeading: string;
		tools: string[];
	};
	projects: { heading: string; items: { name: string; image: string; alt: string; url: string }[] };
	blog: { heading: string };
	contact: { heading: string };
};

export type SectionKey = keyof Content;

// The sections that can be hidden and reordered, in their default order. The
// site settings and the hero are always there.
export const MOVABLE = ['about', 'experience', 'projects', 'blog', 'contact'] as const;
export type Movable = (typeof MOVABLE)[number];

export type Placement = { key: Movable; visible: boolean };

export const SECTION_KEYS: SectionKey[] = ['site', 'hero', ...MOVABLE];

export const SECTION_NAMES: Record<SectionKey, string> = {
	site: 'Site',
	hero: 'Hero',
	about: 'About',
	experience: 'Experience',
	projects: 'Projects',
	blog: 'Blog',
	contact: 'Contact'
};

const project = (name: string, image: string, url: string, alt = '') => ({
	name,
	image: `/assets/img/${image}.webp`,
	alt,
	url
});

export const DEFAULTS: Content = {
	site: {
		name: 'Bigyan Dahal',
		description:
			'Bigyan Dahal is a software engineer, founder of Computer Science World and Linux Users Nepal, am a tech enthusiast and a Software/Computer Engineer.',
		links: [
			{ kind: 'linkedin', url: 'https://linkedin.com/bigyanse' },
			{ kind: 'github', url: 'https://github.com/bigyanse' }
		]
	},
	hero: {
		heading: "Hi, I'm Bigyan",
		designation: 'Software Engineer',
		resume: '/assets/file/Bigyan_Dahal_Résumé.pdf'
	},
	about: {
		heading: 'About',
		text: 'Bigyan Dahal is a **software engineer** with **over two years** of industry experience. Throughout his career, he has worked with diverse clients and teams, focusing on, but not limited to **web development**. He is aspiring toward a career that will allow him to challenge his skills and creativity.',
		image: '/assets/img/logo-png.webp'
	},
	experience: {
		heading: 'Experience',
		jobs: [
			{
				company: 'Geofinity Solutions Pvt. Ltd.',
				date: 'Jan 2025 - Present',
				points: [
					'Built enterprise event management platform for 5,000+ users with payment processing',
					'Led migration from PHP to Laravel/Django stack, achieving 60% performance improvement',
					'Implemented AWS infrastructure and CI/CD pipelines, reducing deployment time by 87%'
				]
			},
			{
				company: 'The Value Crew',
				date: 'Oct 2023 - Jul 2024',
				points: [
					'Developed government portal using PHP/Laravel with 95% accessibility compliance',
					'Enhanced WordPress platform performance, increasing organic traffic by 50%',
					'Built ChatGPT prompt-sharing platform and quotation automation system'
				]
			},
			{
				company: 'Nepal Health Corps',
				date: 'Oct 2022 - Oct 2023',
				points: [
					'Designed and deployed comprehensive website architecture for healthcare organization',
					'Implemented SEO strategies, boosting website traffic by 35%',
					'Optimized performance and maintained 99.9% uptime'
				]
			}
		],
		toolsHeading: 'Tools I Use',
		tools: 'html css sass tailwind javascript typescript react redux nodejs express nestjs nextjs php wordpress laravel python flask django java mongodb postgresql mysql git linux windows nix bash powershell go rust tauri docker kubernetes prometheus grafana aws azure'.split(' ')
	},
	projects: {
		heading: 'Projects',
		items: [
			project('Passman', 'passman', 'https://github.com/bigyanse/passman'),
			project('LMS', 'lms', 'https://github.com/bigyanse/lms-frontend', 'Library Management System'),
			project('Moard', 'moard', 'https://github.com/bigyanse/moard'),
			project('SamacharAPI', 'samacharapi', ''),
			project('Lesdo', 'todoapp', 'https://lesdo.netlify.app', 'Todo App'),
			project('Sweneht', 'sweneht', 'https://sweneht.netlify.app')
		]
	},
	blog: { heading: 'Blog' },
	contact: { heading: 'Contact' }
};
