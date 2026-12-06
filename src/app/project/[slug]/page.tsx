import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllProjectSlugs, getProjectBySlug } from '@/lib/projects';
import MdxArticle from '../../blog/MdxArticle';
import SiteHeader from '../../SiteHeader';

// No /project index page exists; these pages are linked to directly from the home page.
export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return { title: project.title, description: project.excerpt };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  // "LED Visualizer: Music You Can See" -> title "LED Visualizer", subtitle "Music You Can See"
  const split = project.title.indexOf(': ');
  const title = split > 0 ? project.title.slice(0, split) : project.title;
  const subtitle = split > 0 ? project.title.slice(split + 2) : undefined;

  return (
    <div className="px-5 pb-24 pt-8 sm:px-6 sm:pt-10">
      <SiteHeader current="work" />

      <div className="mx-auto mt-12 flex max-w-[1200px] flex-wrap items-start gap-x-14 gap-y-10 sm:mt-14">
        <aside className="smudge flex w-full flex-col gap-4 lg:sticky lg:top-10 lg:max-w-[280px] lg:flex-[1_1_240px]">
          <Link href="/" className="text-sm text-noir-subtle hover:text-noir-text">&larr; All work</Link>
          <h1 className="text-[32px] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[36px]">{title}</h1>
          {subtitle && <p className="text-base text-noir-muted">{subtitle}</p>}
          {project.excerpt && (
            <p className="border-t border-noir-line pt-4 text-[13px] leading-relaxed text-noir-subtle">{project.excerpt}</p>
          )}
        </aside>

        <article className="min-w-0 max-w-[720px] flex-[999_1_560px]">
          <MdxArticle source={project.content} />
        </article>
      </div>
    </div>
  );
}
