import Link from 'next/link';

// Top bar for every page except the home page, which has its own sidebar intro.
export default function SiteHeader({ current }: { current?: 'work' | 'blog' }) {
	const item = (active: boolean) =>
		`flex min-h-[44px] items-center ${active ? 'text-noir-text' : 'text-noir-muted hover:text-noir-text'}`;
	const underline = (active: boolean) => (active ? 'border-b border-noir-text' : '');

	return (
		<header className='smudge mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-1'>
			<Link href='/' className='flex min-h-[44px] items-center text-[17px] font-bold'>Fadil Eledath</Link>
			<nav aria-label='Site' className='flex gap-5 text-sm'>
				<Link href='/' className={item(current === 'work')} aria-current={current === 'work' ? 'page' : undefined}>
					<span className={underline(current === 'work')}>Work</span>
				</Link>
				<Link href='/blog' className={item(current === 'blog')} aria-current={current === 'blog' ? 'page' : undefined}>
					<span className={underline(current === 'blog')}>Blog</span>
				</Link>
				<a href='https://github.com/fadilf/' target='_blank' rel='noopener noreferrer' className={item(false)}>GitHub</a>
				<a href='https://www.linkedin.com/in/fadileledath/' target='_blank' rel='noopener noreferrer' className={item(false)}>LinkedIn</a>
			</nav>
		</header>
	);
}
