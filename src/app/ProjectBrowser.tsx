'use client'
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { categories, formatPeriod, type PortfolioProject } from '@/lib/portfolio';

const CYCLE_MS = 5000;

// Home page body: intro + category switcher on the left, the active category's
// projects as an image grid on the right. Categories auto-cycle every 5 s until the
// visitor picks one (click, keyboard focus, or a #hash link); hovering the grid
// pauses the cycle. Reduced-motion users get no auto-cycling.
export default function ProjectBrowser({ intro }: { intro: React.ReactNode }) {
	const [active, setActive] = useState(0);
	const [locked, setLocked] = useState(false);
	const [paused, setPaused] = useState(false);

	// Honour /#electronics, /#ai and /#fullstack links (on load and when the hash
	// changes), and reduced motion.
	useEffect(() => {
		const applyHash = () => {
			const fromHash = categories.findIndex((c) => `#${c.id}` === window.location.hash);
			if (fromHash >= 0) {
				setActive(fromHash);
				setLocked(true);
			}
		};
		applyHash();
		window.addEventListener('hashchange', applyHash);
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			setLocked(true);
		}
		return () => window.removeEventListener('hashchange', applyHash);
	}, []);

	// Advance to the next category after CYCLE_MS, restarting whenever anything changes.
	useEffect(() => {
		if (locked || paused) return;
		const t = setTimeout(() => setActive((i) => (i + 1) % categories.length), CYCLE_MS);
		return () => clearTimeout(t);
	}, [active, locked, paused]);

	// Warm the image cache so cycling to another category doesn't flash empty tiles.
	useEffect(() => {
		const t = setTimeout(() => {
			categories.forEach((c) => c.projects.forEach((p) => { new Image().src = p.image; }));
		}, 1500);
		return () => clearTimeout(t);
	}, []);

	const pick = useCallback((i: number) => {
		setActive(i);
		setLocked(true);
		window.history.replaceState(null, '', `#${categories[i].id}`);
	}, []);

	const category = categories[active];

	return (
		<div className='mx-auto flex max-w-[1200px] flex-wrap items-start gap-10 sm:gap-14'>
			<aside className='flex w-full flex-col gap-7 sm:max-w-[280px] sm:flex-[1_1_240px] sm:gap-8'>
				<div className='smudge'>{intro}</div>

				<div
					role='group'
					aria-label='Project category'
					className='smudge grid grid-cols-3 gap-x-4 border-t border-noir-line sm:flex sm:flex-col'
					onFocus={() => setLocked(true)}
				>
					{categories.map((c, i) => {
						const on = i === active;
						return (
							<button
								key={c.id}
								type='button'
								aria-pressed={on}
								aria-controls='project-grid'
								onClick={() => pick(i)}
								className={`flex min-h-[64px] w-full flex-col items-start gap-0.5 pt-3.5 text-left transition-colors duration-200 sm:pt-3.5 ${on ? 'text-noir-text' : 'text-noir-faint hover:text-noir-muted'}`}
							>
								<span className='flex w-full items-baseline justify-between gap-2'>
									<span className='text-[15px] font-semibold tracking-[-0.01em] sm:text-[17px]'>{c.label}</span>
									<span className='hidden text-xs tabular-nums sm:inline'>{String(c.projects.length).padStart(2, '0')}</span>
								</span>
								<span className='hidden text-xs text-noir-subtle sm:block'>{c.tagline}</span>
								<span className='mt-2.5 block h-px w-full overflow-hidden bg-noir-line'>
									{on && !locked && (
										<span
											key={`${active}-${paused}`}
											className='cycle-bar'
											style={{ animationDuration: `${CYCLE_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }}
										/>
									)}
								</span>
							</button>
						);
					})}
				</div>
			</aside>

			<section
				id='project-grid'
				aria-label={`${category.label} projects`}
				className='grid min-w-0 flex-[999_1_560px] grid-cols-2 gap-x-3.5 gap-y-6 sm:grid-cols-[repeat(auto-fill,minmax(190px,1fr))] sm:gap-x-[18px] sm:gap-y-7'
				onMouseEnter={() => setPaused(true)}
				onMouseLeave={() => setPaused(false)}
			>
				{category.projects.map((p) => <ProjectTile key={p.title} project={p} />)}
			</section>
		</div>
	);
}

function ProjectTile({ project }: { project: PortfolioProject }) {
	const body = (
		<>
			<div className='aspect-[4/3] overflow-hidden rounded-sm border border-noir-line bg-noir-panel transition-colors duration-200 group-hover:border-noir-strong'>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img src={project.image} alt='' loading='lazy' className='h-full w-full object-cover opacity-90 transition-opacity duration-200 group-hover:opacity-100' />
			</div>
			<div className='smudge flex flex-col gap-[3px]'>
				<span className='text-[15px] font-semibold leading-tight tracking-[-0.01em] text-noir-text'>{project.title}</span>
				<span className='text-xs text-noir-subtle'>{formatPeriod(project.timePeriod)} — {project.doneFor}</span>
				<span className='text-[13px] leading-snug text-noir-muted'>{project.blurb}</span>
			</div>
		</>
	);

	const className = 'group flex flex-col gap-2.5';
	if (!project.link) return <div className={className}>{body}</div>;
	if (project.link.startsWith('/')) return <Link href={project.link} className={className}>{body}</Link>;
	return <a href={project.link} target='_blank' rel='noopener noreferrer' className={className}>{body}</a>;
}
