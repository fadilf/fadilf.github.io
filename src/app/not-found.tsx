import Link from 'next/link';
import SiteHeader from './SiteHeader';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col px-5 pt-8 sm:px-6 sm:pt-10">
      <SiteHeader />
      <div className="smudge mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center gap-4 py-24">
        <span className="text-[13px] tabular-nums text-noir-subtle">Error 404</span>
        <h1 className="text-[64px] font-bold leading-[0.9] tracking-[-0.04em] sm:text-[120px]">No signal</h1>
        <p className="max-w-[460px] text-[17px] leading-relaxed text-noir-muted">
          This page could not be found. It may have moved, or the link may be mistyped.
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          <Link href="/" className="inline-flex min-h-[44px] items-center rounded-sm border border-noir-text px-[18px] text-sm font-semibold">Back home</Link>
          <Link href="/blog" className="inline-flex min-h-[44px] items-center rounded-sm border border-noir-strong px-[18px] text-sm font-semibold">Read the blog</Link>
        </div>
      </div>
    </div>
  );
}
