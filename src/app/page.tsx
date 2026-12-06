import Link from 'next/link';
import ProjectBrowser from './ProjectBrowser';

export default function Home() {
	return (
		<div className='px-5 pb-20 pt-10 sm:px-6 sm:pt-14'>
			<ProjectBrowser intro={<Intro />} />
		</div>
	);
}

function Intro() {
	return (
		<div className='flex flex-col gap-4'>
			<div className='flex items-center gap-4 sm:flex-col sm:items-start'>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img src='/pre_grad.jpg' alt='Fadil Eledath' width={64} height={64} className='h-14 w-14 shrink-0 rounded object-cover sm:h-16 sm:w-16' />
				<h1 className='text-[32px] font-bold leading-none tracking-[-0.02em] sm:text-[40px]'>Fadil Eledath</h1>
			</div>
			<p className='text-[15px] leading-normal text-noir-muted'>
				Developer of things that are novel and practical, physical and digital, at every level of abstraction. Currently working at DMC Inc.
			</p>
			<nav aria-label='Elsewhere' className='flex gap-5 text-sm'>
				<a href='https://github.com/fadilf/' target='_blank' rel='noopener noreferrer' className='flex min-h-[32px] items-center hover:text-white'>GitHub</a>
				<a href='https://www.linkedin.com/in/fadileledath/' target='_blank' rel='noopener noreferrer' className='flex min-h-[32px] items-center hover:text-white'>LinkedIn</a>
				<Link href='/blog' className='flex min-h-[32px] items-center hover:text-white'>Blog</Link>
			</nav>
		</div>
	);
}
