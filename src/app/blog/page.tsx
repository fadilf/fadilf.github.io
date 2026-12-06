import Link from 'next/link';
import { getAllPosts } from '@/lib/blog';
import SiteHeader from '../SiteHeader';

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="px-5 pb-20 pt-8 sm:px-6 sm:pt-10">
      <SiteHeader current="blog" />

      <div className="mx-auto mt-14 max-w-[1200px] sm:mt-16">
        <div className="max-w-[760px]">
          <div className="smudge flex flex-col gap-2.5">
            <h1 className="text-[40px] font-bold leading-none tracking-[-0.02em]">Blog</h1>
            <p className="text-[15px] text-noir-muted">Thoughts on engineering, projects, and things I&apos;m learning.</p>
          </div>

          <ol className="mt-10 border-t border-noir-line">
            {posts.map((post) => (
              <li key={post.slug} className="border-b border-noir-line">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[110px_minmax(0,1fr)]"
                >
                  <time dateTime={post.date} className="smudge pt-1 text-xs tabular-nums text-noir-subtle">
                    {formatDate(post.date)}
                  </time>
                  <span className="flex flex-col gap-1.5">
                    <span className="smudge text-lg font-semibold leading-snug decoration-noir-strong underline-offset-4 group-hover:underline">
                      {post.title}
                    </span>
                    <span className="text-sm leading-normal text-noir-muted">{post.excerpt}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

function formatDate(dateStr: string): string {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
