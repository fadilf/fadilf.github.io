// Home page project data: one flat list, newest first, where each project carries one
// or more tags. Picking a tag on the home page highlights its projects and dims the rest.
// `link` is a site path ("/project/...", "/blog/...") or an external URL; leave it empty
// for projects with nothing to link to. `image` is a path under public/.

export const tags = [
	{ id: 'hardware', label: 'Hardware', tagline: 'Circuits, firmware, and things you can touch' },
	{ id: 'ai', label: 'AI', tagline: 'Models, agents, and OCR' },
	{ id: 'data', label: 'Data', tagline: 'Scrapers, pipelines, and analysis' },
	{ id: 'web', label: 'Web', tagline: 'Apps, extensions, and front ends' },
	{ id: 'tools', label: 'Tools', tagline: 'Built for other engineers' },
	{ id: 'play', label: 'Play', tagline: 'Escape rooms, puzzles, and games' },
] as const;

// Each id is also a URL hash, so /#hardware opens with that tag highlighted.
export type TagId = (typeof tags)[number]['id'];

export interface PortfolioProject {
	title: string;
	doneFor: string;
	timePeriod: number[];
	blurb: string;
	link: string;
	image: string;
	tags: TagId[];
}

export const projects: PortfolioProject[] = [
	{ title: 'notedown', doneFor: 'Personal', timePeriod: [2026], blurb: 'Open source Wispr Flow alternative for Android for easy dictation and cleanup.', link: 'https://github.com/fadilf/notedown', image: '/thumbnails/notedown.jpg', tags: ['ai', 'web'] },
	{ title: 'Runtime', doneFor: 'Personal', timePeriod: [2026], blurb: 'An offline Android app-usage tracker with session-length statistics that never leave the phone.', link: 'https://github.com/fadilf/runtime', image: '/thumbnails/runtime.jpg', tags: ['data', 'web'] },
	{ title: 'g-speak', doneFor: 'Personal', timePeriod: [2026], blurb: 'An OpenCode fork that understands LabVIEW graphical code without fine-tuning.', link: '/blog/g-speak', image: '/blogs/g-speak/start.png', tags: ['ai', 'tools'] },
	{ title: 'Rice Archives OCR', doneFor: 'Personal', timePeriod: [2026], blurb: 'Cloud OCR over a century of Rice student publications.', link: 'https://github.com/fadilf/rice-student-publications-ocr', image: '/blogs/thresher/food-riot-1918.png', tags: ['ai', 'data'] },
	{ title: 'Sky Sight', doneFor: 'Personal', timePeriod: [2026], blurb: 'A Pokédex for the sky: learn to classify Houston’s clouds.', link: 'https://github.com/fadilf/sky-sight', image: '/thumbnails/sky-sight.png', tags: ['ai', 'play'] },
	{ title: 'celeb-data', doneFor: 'Personal', timePeriod: [2026], blurb: 'Are people moving on from celebrity deaths faster? Surprisingly, no.', link: 'https://github.com/fadilf/celeb-data', image: '/thumbnails/celeb-data.png', tags: ['data'] },
	{ title: 'Entourage', doneFor: 'Personal', timePeriod: [2026], blurb: 'Slack-like workspaces for running CLI agents on a home lab.', link: 'https://github.com/fadilf/entourage', image: '/thumbnails/entourage.png', tags: ['ai', 'web', 'tools'] },
	{ title: 'GOES Display', doneFor: 'Personal', timePeriod: [2025, 2026], blurb: 'Live satellite views of Earth and the Moon, seen through magnifying lenses.', link: '/project/goes', image: '/thumbnails/goes.jpg', tags: ['hardware', 'data'] },
	{ title: 'GPreview', doneFor: 'Personal', timePeriod: [2025, 2026], blurb: 'A LabVIEW-to-HTML preview pipeline and VS Code extension.', link: 'https://github.com/fadilf/gpreview-vscode', image: '/thumbnails/gpreview-demo.webp', tags: ['tools', 'web'] },
	{ title: 'QuizHP', doneFor: 'Personal', timePeriod: [2025], blurb: 'An MCP server that turns quiz questions into 125+ canvas mini-games.', link: 'https://quizhp.com/', image: '/thumbnails/quizhp.png', tags: ['ai', 'web', 'play'] },
	{ title: 'DMC-Complete', doneFor: 'DMC, Inc.', timePeriod: [2025], blurb: 'Markov-chain code completion for LabVIEW.', link: 'https://www.dmcinfo.com/blog/40065/dmc-complete-faster-labview-coding-with-old-fashioned-ai/', image: '/thumbnails/dmc-complete.webp', tags: ['ai', 'tools'] },
	{ title: 'WebTDMS', doneFor: 'DMC, Inc.', timePeriod: [2024], blurb: 'A no-install browser viewer for TDMS and CSV test data.', link: 'https://www.dmcinfo.com/blog/16273/webtdms-a-powerful-tdms-and-csv-analyzer/', image: '/thumbnails/webtdms.png', tags: ['data', 'web', 'tools'] },
	{ title: 'Lovett-Shaped Toaster', doneFor: 'Personal', timePeriod: [2024], blurb: 'Rice jokes that Lovett College looks like a toaster, so I made a toaster that looks like Lovett.', link: '/project/lovett-toaster', image: '/thumbnails/lovett-toaster.jpg', tags: ['hardware', 'play'] },
	{ title: 'Week Clock', doneFor: 'Personal', timePeriod: [2024], blurb: 'An analog clock that tracks the day of the week, driven by an ESP32 and a stepper motor.', link: '', image: '/thumbnails/week-clock.jpg', tags: ['hardware', 'play'] },
	{ title: 'Silent Comms Device', doneFor: 'Senior Design Project', timePeriod: [2022, 2023], blurb: 'Silent switches, bone conduction and haptics for non-verbal, non-visual comms.', link: '/project/speakeasy', image: '/projects/speakeasy/poster.jpg', tags: ['hardware'] },
	{ title: 'Web-Based News Storytelling', doneFor: 'Rice Thresher', timePeriod: [2022, 2023], blurb: 'Interactive web stories for the Rice Thresher.', link: 'https://projects.ricethresher.org/projects/baseball', image: '/thumbnails/thresher.png', tags: ['web'] },
	{ title: 'Bill.com Receipt Challenge', doneFor: 'Rice Datathon', timePeriod: [2023], blurb: 'Fuzzy-matched receipts to table entries using OCR and Maps data.', link: '', image: '/thumbnails/bill.png', tags: ['ai', 'data'] },
	{ title: 'IPEDS Data Exploration', doneFor: 'Personal', timePeriod: [2023], blurb: 'Rice’s spending compared with its peers and U.S. News rankings.', link: 'https://github.com/fadilf/college/blob/main/EDA.ipynb', image: '/thumbnails/ipeds.png', tags: ['data'] },
	{ title: 'Love Poet Anachronism', doneFor: 'ENGL 254', timePeriod: [2023], blurb: 'A mock dating app for famous love poets.', link: 'https://github.com/fadilf/dating-app-anachronism', image: '/thumbnails/anachronism.png', tags: ['web', 'play'] },
	{ title: 'DFT Match Game', doneFor: 'Personal', timePeriod: [2023], blurb: 'Match photos to the magnitude plots of their 2D Fourier transforms.', link: 'https://fadileledath.com/dftgame/', image: '/thumbnails/dftgame.jpg', tags: ['play', 'web'] },
	{ title: 'Trashberry', doneFor: 'Personal', timePeriod: [2016, 2022], blurb: 'NFC reverse-vending machine that tracks and sorts litter.', link: '/project/trashberry', image: '/thumbnails/trashberry.jpg', tags: ['hardware'] },
	{ title: 'Space Mission Escape Room', doneFor: 'Rice Escape Club', timePeriod: [2021, 2022], blurb: 'Chief EE: puzzle feasibility and lower-latency comms tools.', link: '', image: '/thumbnails/space.jpg', tags: ['hardware', 'play'] },
	{ title: 'LED Visualizer', doneFor: 'ELEC 327', timePeriod: [2022], blurb: 'RC filter array and an MSP430 driving WS2812b LEDs to the music.', link: '/project/led-visualizer', image: '/thumbnails/visualizer.jpg', tags: ['hardware'] },
	{ title: 'Rice Course Utilities', doneFor: 'Personal', timePeriod: [2022], blurb: 'A scraper, two course browsers and a calendar exporter.', link: 'https://fadileledath.com/RiceCourseUtilities/', image: '/thumbnails/courseutils.png', tags: ['web', 'data'] },
	{ title: 'Jira Work-Logging App', doneFor: 'Target RWE', timePeriod: [2022], blurb: 'Rebuilt hour logging on the Jira Forge API.', link: 'https://github.com/fadilf/jira-work-logger', image: '/thumbnails/jira.png', tags: ['web', 'tools'] },
	{ title: 'Online Puzzlehunt', doneFor: 'Rice Escape', timePeriod: [2021], blurb: 'Hosted and restyled a Django puzzlehunt when COVID closed the escape rooms.', link: '', image: '/thumbnails/puzzlehunt.jpg', tags: ['web', 'play'] },
	{ title: 'IoT WFH Desk', doneFor: 'Inner Space Interior Design', timePeriod: [2020], blurb: 'Smart desk prototype, companion app, dashboard and telemetry pipeline.', link: '/project/iot-wfh-desk', image: '/thumbnails/hornbill.jpg', tags: ['hardware', 'web', 'data'] },
	{ title: 'Steam Tunnel Escape Room', doneFor: 'Rice Escape Club', timePeriod: [2019, 2020], blurb: 'Host monitoring tools, a tuned thongophone puzzle and a light-up door.', link: '', image: '/thumbnails/steam.jpg', tags: ['hardware', 'play'] },
	{ title: 'Loan Default Prediction', doneFor: 'SA Home Loans', timePeriod: [2020], blurb: 'Payment-method opt-out prediction across 20,000 applicants.', link: '', image: '/thumbnails/sahl.jpg', tags: ['ai', 'data'] },
	{ title: 'Productivity Period', doneFor: 'Hackrice Hackathon', timePeriod: [2019], blurb: 'A Chrome extension with a timer synced across devices for group study.', link: 'https://github.com/fadilf/productivity-period', image: '/thumbnails/productivity.png', tags: ['web'] },
	{ title: 'Project Lily', doneFor: 'FIRST LEGO League', timePeriod: [2017, 2018], blurb: 'A prototype floating robot designed to filter floodwater and flag survivors to rescuers on a live map.', link: '/project/lily', image: '/thumbnails/lily.jpg', tags: ['hardware', 'web'] },
	{ title: 'DelegatePal', doneFor: 'Personal', timePeriod: [2016, 2018], blurb: 'MUN research tools, now serverless on the Google Drive API.', link: '/project/delegatepal', image: '/thumbnails/dp.png', tags: ['web'] },
	{ title: 'Maverick Youth', doneFor: 'Personal', timePeriod: [2014, 2018], blurb: 'Co-founded a site where students worldwide published 330+ articles on issues they cared about.', link: '', image: '/thumbnails/maverick-youth.jpg', tags: ['web'] },
	{ title: 'Miato', doneFor: 'Personal', timePeriod: [2016], blurb: 'A Raspberry Pi hub that powers its modules by induction and runs them from a web app.', link: '/project/miato', image: '/thumbnails/miato.webp', tags: ['hardware', 'web'] },
	{ title: 'Project Taraxacum', doneFor: 'World Robot Olympiad', timePeriod: [2015], blurb: 'A dandelion-inspired prototype soil-sampling rover driven over the internet. UAE champion, 10th worldwide.', link: '/project/taraxacum', image: '/thumbnails/taraxacum.jpg', tags: ['hardware', 'web'] },
	{ title: 'Project Theseus', doneFor: 'World Robot Olympiad', timePeriod: [2014], blurb: 'A LEGO Moon rover steered by head and hand motion. 1st at WRO Dubai.', link: '/project/theseus', image: '/thumbnails/theseus.jpg', tags: ['hardware'] },
	{ title: 'The Oasis Robots', doneFor: 'World Robot Olympiad', timePeriod: [2013], blurb: 'A LEGO demo of robots to clean and promote Oman’s ancient Aflaj channels. 5th at the world final.', link: '/project/oasis-robots', image: '/thumbnails/oasis-robots.jpg', tags: ['hardware'] },
];

// [2022, 2023] -> "2022–23", [2016, 2022] -> "2016–22", [2024] -> "2024"
export function formatPeriod(period: number[]): string {
	if (period.length < 2) return String(period[0]);
	const [start, end] = period;
	const sameCentury = Math.floor(start / 100) === Math.floor(end / 100);
	return `${start}–${sameCentury ? String(end).slice(-2) : end}`;
}
