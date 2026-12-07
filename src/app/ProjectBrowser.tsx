'use client'
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { formatPeriod, projects, tags, type PortfolioProject, type TagId } from '@/lib/portfolio';

type Selection = 'all' | TagId;

// Old category hashes, kept so existing /#electronics and /#fullstack links still land somewhere.
const LEGACY_HASHES: Record<string, TagId> = { electronics: 'hardware', fullstack: 'web' };

const isTag = (id: string): id is TagId => tags.some((t) => t.id === id);
const countFor = (id: Selection) => (id === 'all' ? projects.length : projects.filter((p) => p.tags.includes(id)).length);

// Home page body: intro + tag list on the left, every project in one grid on the right.
// Picking a tag frames its projects with a grainy underlight and slightly fades the rest;
// picking it again clears it.
// On wide screens the tag list sticks beside the grid; on narrow screens it becomes a
// sticky, horizontally scrolling chip bar above the grid.
export default function ProjectBrowser({ intro }: { intro: React.ReactNode }) {
	const [selected, setSelected] = useState<Selection>('all');
	const groupRef = useRef<HTMLDivElement>(null);

	// Honour /#hardware, /#ai, ... links (on load and when the hash changes).
	useEffect(() => {
		const applyHash = () => {
			const hash = window.location.hash.slice(1);
			const id = LEGACY_HASHES[hash] ?? hash;
			setSelected(isTag(id) ? id : 'all');
		};
		applyHash();
		window.addEventListener('hashchange', applyHash);
		return () => window.removeEventListener('hashchange', applyHash);
	}, []);

	// In the narrow-screen chip bar, scroll the selected chip into view (e.g. /#play on load).
	useEffect(() => {
		const group = groupRef.current;
		const chip = group?.querySelector<HTMLElement>('[aria-pressed="true"]');
		if (!group || !chip || group.scrollWidth <= group.clientWidth) return;
		const g = group.getBoundingClientRect();
		const c = chip.getBoundingClientRect();
		if (c.left < g.left || c.right > g.right) group.scrollLeft += c.left - g.left - 20;
	}, [selected]);

	const pick = (id: Selection) => {
		const next = id === selected ? 'all' : id;
		setSelected(next);
		window.history.replaceState(null, '', window.location.pathname + window.location.search + (next === 'all' ? '' : `#${next}`));
	};

	const options: { id: Selection; label: string; tagline: string }[] = [
		{ id: 'all', label: 'All projects', tagline: 'Everything, newest first' },
		...tags,
	];
	const selectedLabel = tags.find((t) => t.id === selected)?.label;

	return (
		<div className='mx-auto flex max-w-[1200px] flex-col gap-8 lg:flex-row lg:items-start lg:gap-14'>
			{/* Below lg the aside dissolves so its tag bar can stick against the whole page. */}
			<aside className='contents lg:flex lg:w-[280px] lg:shrink-0 lg:flex-col lg:gap-8 lg:self-stretch'>
				<div className='smudge'>{intro}</div>

				<div className='sticky top-0 z-10 -mx-5 border-b border-noir-line bg-noir-bg px-5 py-2.5 sm:-mx-6 sm:px-6 lg:top-8 lg:mx-0 lg:border-0 lg:bg-transparent lg:p-0'>
					<p className='smudge hidden pb-2.5 text-xs uppercase tracking-[0.08em] text-noir-subtle lg:block'>Highlight by tag</p>
					<div
						ref={groupRef}
						role='group'
						aria-label='Highlight projects by tag'
						className='smudge flex gap-2 overflow-x-auto lg:flex-col lg:gap-0 lg:overflow-visible lg:border-b lg:border-noir-line'
					>
						{options.map((o) => {
							const on = o.id === selected;
							return (
								<button
									key={o.id}
									type='button'
									aria-pressed={on}
									aria-controls='project-grid'
									onClick={() => pick(o.id)}
									className={`flex min-h-[44px] shrink-0 items-center gap-2 rounded-sm border px-3 text-sm transition-colors duration-200 lg:min-h-[64px] lg:w-full lg:flex-col lg:items-start lg:gap-0.5 lg:rounded-none lg:border-0 lg:border-t lg:px-0 lg:pb-3 lg:pt-3.5 lg:text-left ${on ? 'border-noir-text bg-noir-text text-noir-bg lg:border-noir-text lg:bg-transparent lg:text-noir-text' : 'border-noir-line text-noir-muted hover:text-noir-text lg:text-noir-faint lg:hover:text-noir-muted'}`}
								>
									<span className='flex items-baseline gap-2 lg:w-full lg:justify-between'>
										<span className='flex items-center gap-2.5 font-semibold tracking-[-0.01em] lg:text-[17px]'>
											<span aria-hidden='true' className={`hidden h-[7px] w-[7px] rounded-[1px] border lg:block ${on ? 'border-noir-text bg-noir-text' : 'border-noir-strong'}`} />
											{o.label}
										</span>
										<span className='text-xs tabular-nums'>{String(countFor(o.id)).padStart(2, '0')}</span>
									</span>
									<span className='hidden pl-[17px] text-xs text-noir-subtle lg:block'>{o.tagline}</span>
								</button>
							);
						})}
					</div>
					<p aria-live='polite' className='smudge sr-only pt-3.5 text-[13px] text-noir-subtle lg:not-sr-only'>
						{selected === 'all'
							? `Showing all ${projects.length} projects. Pick a tag to highlight its projects.`
							: `${countFor(selected)} of ${projects.length} projects tagged ${selectedLabel}. Click it again to clear.`}
					</p>
				</div>
			</aside>

			<section
				id='project-grid'
				aria-label='Projects'
				className='grid min-w-0 flex-1 grid-cols-2 gap-x-3.5 gap-y-6 sm:grid-cols-[repeat(auto-fill,minmax(190px,1fr))] sm:gap-x-[18px] sm:gap-y-7'
			>
				{projects.map((p) => <ProjectTile key={p.title} project={p} selected={selected} />)}
			</section>
		</div>
	);
}

function ProjectTile({ project, selected }: { project: PortfolioProject; selected: Selection }) {
	const filtering = selected !== 'all';
	const framed = filtering && project.tags.includes(selected);
	const faded = filtering && !framed;
	const selectedLabel = tags.find((t) => t.id === selected)?.label;
	// Put the highlighted tag first so it lines up across the framed tiles.
	const ordered = [...project.tags].sort((a, b) => Number(b === selected) - Number(a === selected));

	const body = (
		<>
			<div className='relative'>
				{/* Underlight: a rounded block inset behind the image, blurred and grained by #noisyGlow (layout.tsx). */}
				{framed && <span aria-hidden='true' className='pointer-events-none absolute inset-5 rounded-[10%] bg-noir-text [filter:url(#noisyGlow)]' />}
				<div className={`relative aspect-[4/3] overflow-hidden rounded-sm border bg-noir-panel transition-[border-color,box-shadow] duration-200 ${framed ? 'border-noir-text shadow-[0_0_0_1px_theme(colors.noir.text)]' : 'border-noir-line group-hover:border-noir-strong'}`}>
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img src={project.image} alt='' loading='lazy' className='h-full w-full object-cover opacity-90 transition-opacity duration-200 group-hover:opacity-100' />
					{framed && (
						<span className='absolute left-2 top-2 rounded-sm bg-noir-text px-[7px] py-[3px] text-[11px] font-bold uppercase tracking-[0.06em] text-noir-bg'>
							{selectedLabel}
						</span>
					)}
				</div>
			</div>
			<div className='smudge flex flex-col gap-1'>
				<span className='text-[15px] font-semibold leading-tight tracking-[-0.01em] text-noir-text'>{project.title}</span>
				<span className='text-xs text-noir-subtle'>{formatPeriod(project.timePeriod)} — {project.doneFor}</span>
				<span className='flex flex-wrap gap-x-1.5 gap-y-1 text-[11px] uppercase tracking-[0.06em]'>
					{ordered.map((id) => {
						const match = id === selected;
						return (
							<span key={id} className={`rounded-sm border px-1.5 py-px ${match ? 'border-noir-text bg-noir-text text-noir-bg' : 'border-noir-strong text-noir-muted'}`}>
								{tags.find((t) => t.id === id)?.label}
							</span>
						);
					})}
				</span>
				<span className='text-[13px] leading-snug text-noir-muted'>{project.blurb}</span>
			</div>
		</>
	);

	// Untagged tiles fade only slightly and come back on hover or keyboard focus.
	const className = `group flex flex-col gap-2.5 transition-opacity duration-200 motion-reduce:transition-none ${faded ? 'opacity-70 hover:opacity-100 focus-visible:opacity-100' : ''}`;
	if (!project.link) return <div className={className}>{body}</div>;
	if (project.link.startsWith('/')) return <Link href={project.link} className={className}>{body}</Link>;
	return <a href={project.link} target='_blank' rel='noopener noreferrer' className={className}>{body}</a>;
}
