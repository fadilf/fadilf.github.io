import Link from 'next/link';
import { getAllPosts, getPostBySlug } from '@/lib/blog';
import { notFound } from 'next/navigation';
import MdxArticle from '../MdxArticle';
import SiteHeader from '../../SiteHeader';

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  // Posts are sorted newest first.
  const posts = getAllPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  const newer = index > 0 ? posts[index - 1] : undefined;
  const older = index < posts.length - 1 ? posts[index + 1] : undefined;

  return (
    <div className="px-5 pb-24 pt-8 sm:px-6 sm:pt-10">
      <SiteHeader current="blog" />

      <article className="mx-auto mt-14 max-w-[680px] sm:mt-16">
        <div className="smudge flex flex-col gap-3.5">
          <Link href="/blog" className="text-sm text-noir-subtle hover:text-noir-text">&larr; All posts</Link>
          <time dateTime={post.date} className="text-[13px] tabular-nums text-noir-subtle">{formatDate(post.date)}</time>
          <h1 className="text-[32px] font-bold leading-tight tracking-[-0.02em] sm:text-[40px]">{post.title}</h1>
        </div>

        <div className="mt-8">
          <MdxArticle source={post.content} />
        </div>

        <nav aria-label="More posts" className="mt-14 flex flex-wrap justify-between gap-4 border-t border-noir-line pt-6 text-sm">
          {older ? (
            <Link href={`/blog/${older.slug}`} className="flex max-w-[48%] flex-col gap-1 hover:text-white">
              <span className="text-xs text-noir-subtle">&larr; Older</span>
              {older.title}
            </Link>
          ) : <span />}
          {newer && (
            <Link href={`/blog/${newer.slug}`} className="ml-auto flex max-w-[48%] flex-col gap-1 text-right hover:text-white">
              <span className="text-xs text-noir-subtle">Newer &rarr;</span>
              {newer.title}
            </Link>
          )}
        </nav>
      </article>
    </div>
  );
}

function formatDate(dateStr: string): string {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
