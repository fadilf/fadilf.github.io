// Home page project data, grouped into the three categories the switcher cycles through.
// `link` is a site path ("/project/...", "/blog/...") or an external URL; leave it empty
// for projects with nothing to link to. `image` is a path under public/.

export interface PortfolioProject {
	title: string;
	doneFor: string;
	timePeriod: number[];
	blurb: string;
	link: string;
	image: string;
}

export interface PortfolioCategory {
	id: string;      // also the URL hash, so /#electronics opens that category
	label: string;
	tagline: string;
	projects: PortfolioProject[];
}

export const categories: PortfolioCategory[] = [
	{
		id: 'electronics',
		label: 'Electronics',
		tagline: 'Systems, signals, and solder',
		projects: [
			{ title: 'Silent Comms Device', doneFor: 'Senior Design Project', timePeriod: [2022, 2023], blurb: 'Silent switches, bone conduction and haptics for non-verbal, non-visual comms.', link: '/project/speakeasy', image: '/projects/speakeasy/poster.jpg' },
			{ title: 'IoT WFH Desk', doneFor: 'Inner Space Interior Design', timePeriod: [2020], blurb: 'Smart desk prototype, companion app, dashboard and telemetry pipeline.', link: '/project/iot-wfh-desk', image: '/thumbnails/hornbill.jpg' },
			{ title: 'Trashberry', doneFor: 'Personal', timePeriod: [2016, 2022], blurb: 'NFC reverse-vending machine that tracks and sorts litter.', link: '/project/trashberry', image: '/thumbnails/trashberry.jpg' },
			{ title: 'Space Mission Escape Room', doneFor: 'Rice Escape Club', timePeriod: [2021, 2022], blurb: 'Chief EE: puzzle feasibility and lower-latency comms tools.', link: '', image: '/thumbnails/space.jpg' },
			{ title: 'Steam Tunnel Escape Room', doneFor: 'Rice Escape Club', timePeriod: [2019, 2020], blurb: 'Host monitoring tools, a tuned thongophone puzzle and a light-up door.', link: '', image: '/thumbnails/steam.jpg' },
			{ title: 'LED Visualizer', doneFor: 'ELEC 327', timePeriod: [2022], blurb: 'RC filter array and an MSP430 driving WS2812b LEDs to the music.', link: '/project/led-visualizer', image: '/thumbnails/visualizer.jpg' },
		],
	},
	{
		id: 'ai',
		label: 'AI/ML/Data',
		tagline: 'Parsers, pandas, and PyTorch',
		projects: [
			{ title: 'g-speak', doneFor: 'Personal', timePeriod: [2026], blurb: 'An OpenCode fork that understands LabVIEW graphical code without fine-tuning.', link: '/blog/g-speak', image: '/blogs/g-speak/start.png' },
			{ title: 'Rice Archives OCR', doneFor: 'Personal', timePeriod: [2026], blurb: 'Cloud OCR over a century of Rice student publications.', link: 'https://github.com/fadilf/rice-student-publications-ocr', image: '/blogs/thresher/food-riot-1918.png' },
			{ title: 'Sky Sight', doneFor: 'Personal', timePeriod: [2026], blurb: 'A Pokédex for the sky: learn to classify Houston’s clouds.', link: 'https://github.com/fadilf/sky-sight', image: '/thumbnails/sky-sight.png' },
			{ title: 'celeb-data', doneFor: 'Personal', timePeriod: [2026], blurb: 'Are people moving on from celebrity deaths faster? Surprisingly, no.', link: 'https://github.com/fadilf/celeb-data', image: '/thumbnails/celeb-data.png' },
			{ title: 'Entourage', doneFor: 'Personal', timePeriod: [2026], blurb: 'Slack-like workspaces for running CLI agents on a home lab.', link: 'https://github.com/fadilf/entourage', image: '/thumbnails/entourage.png' },
			{ title: 'QuizHP', doneFor: 'Personal', timePeriod: [2025], blurb: 'An MCP server that turns quiz questions into 125+ canvas mini-games.', link: 'https://quizhp.com/', image: '/thumbnails/quizhp.png' },
			{ title: 'DMC-Complete', doneFor: 'DMC, Inc.', timePeriod: [2025], blurb: 'Markov-chain code completion for LabVIEW.', link: 'https://www.dmcinfo.com/blog/40065/dmc-complete-faster-labview-coding-with-old-fashioned-ai/', image: '/thumbnails/dmc-complete.webp' },
			{ title: 'WebTDMS', doneFor: 'DMC, Inc.', timePeriod: [2024], blurb: 'A no-install browser viewer for TDMS and CSV test data.', link: 'https://www.dmcinfo.com/blog/16273/webtdms-a-powerful-tdms-and-csv-analyzer/', image: '/thumbnails/webtdms.png' },
			{ title: 'Bill.com Receipt Challenge', doneFor: 'Rice Datathon', timePeriod: [2023], blurb: 'Fuzzy-matched receipts to table entries using OCR and Maps data.', link: '', image: '/thumbnails/bill.png' },
			{ title: 'IPEDS Data Exploration', doneFor: 'Personal', timePeriod: [2023], blurb: 'Rice’s spending compared with its peers and U.S. News rankings.', link: 'https://github.com/fadilf/college/blob/main/EDA.ipynb', image: '/thumbnails/ipeds.png' },
			{ title: 'Rice Course Utilities', doneFor: 'Personal', timePeriod: [2022], blurb: 'A scraper, two course browsers and a calendar exporter.', link: 'https://fadileledath.com/RiceCourseUtilities/', image: '/thumbnails/courseutils.png' },
			{ title: 'Loan Default Prediction', doneFor: 'SA Home Loans', timePeriod: [2020], blurb: 'Payment-method opt-out prediction across 20,000 applicants.', link: '', image: '/thumbnails/sahl.jpg' },
		],
	},
	{
		id: 'fullstack',
		label: 'Full Stack',
		tagline: 'Web student becomes the webmaster',
		projects: [
			{ title: 'GPreview', doneFor: 'Personal', timePeriod: [2025, 2026], blurb: 'A LabVIEW-to-HTML preview pipeline and VS Code extension.', link: 'https://github.com/fadilf/gpreview-vscode', image: '/thumbnails/gpreview-demo.webp' },
			{ title: 'Web-Based News Storytelling', doneFor: 'Rice Thresher', timePeriod: [2022, 2023], blurb: 'Interactive web stories for the Rice Thresher.', link: 'https://projects.ricethresher.org/projects/baseball', image: '/thumbnails/thresher.png' },
			{ title: 'DelegatePal', doneFor: 'Personal', timePeriod: [2016, 2018], blurb: 'MUN research tools, now serverless on the Google Drive API.', link: '/project/delegatepal', image: '/thumbnails/dp.png' },
			{ title: 'Jira Work-Logging App', doneFor: 'Target RWE', timePeriod: [2022], blurb: 'Rebuilt hour logging on the Jira Forge API.', link: 'https://github.com/fadilf/jira-work-logger', image: '/thumbnails/jira.png' },
			{ title: 'Love Poet Anachronism', doneFor: 'ENGL 254', timePeriod: [2023], blurb: 'A mock dating app for famous love poets.', link: 'https://github.com/fadilf/dating-app-anachronism', image: '/thumbnails/anachronism.png' },
			{ title: 'Online Puzzlehunt', doneFor: 'Rice Escape', timePeriod: [2021], blurb: 'Hosted and restyled a Django puzzlehunt when COVID closed the escape rooms.', link: '', image: '/thumbnails/puzzlehunt.jpg' },
			{ title: 'Productivity Period', doneFor: 'Hackrice Hackathon', timePeriod: [2019], blurb: 'A Chrome extension with a timer synced across devices for group study.', link: 'https://github.com/fadilf/productivity-period', image: '/thumbnails/productivity.png' },
		],
	},
];

// [2022, 2023] -> "2022–23", [2016, 2022] -> "2016–22", [2024] -> "2024"
export function formatPeriod(period: number[]): string {
	if (period.length < 2) return String(period[0]);
	const [start, end] = period;
	const sameCentury = Math.floor(start / 100) === Math.floor(end / 100);
	return `${start}–${sameCentury ? String(end).slice(-2) : end}`;
}
