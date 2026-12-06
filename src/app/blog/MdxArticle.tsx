import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypePrettyCode from 'rehype-pretty-code';
import remarkGfm from 'remark-gfm';
import LightboxImage from './LightboxImage';
import ExpandableCard from './ExpandableCard';
import PlaygroundEmbed from './PlaygroundEmbed';

function ArticleLink(props: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a {...props} target="_blank" rel="noopener noreferrer" />;
}

// Shared MDX renderer + prose styling for blog posts and project pages.
export default function MdxArticle({ source }: { source: string }) {
  return (
    <div className="prose prose-invert max-w-none text-[17px] leading-[1.7]
      prose-p:text-noir-body prose-li:text-noir-body prose-ul:text-noir-body prose-ol:text-noir-body
      prose-headings:text-noir-text prose-headings:font-bold prose-headings:tracking-[-0.01em] prose-headings:[filter:url(#smudge)]
      prose-h2:text-2xl prose-h2:mt-12 prose-h3:text-xl
      prose-strong:text-noir-text prose-em:text-noir-text
      prose-a:text-noir-text prose-a:underline prose-a:decoration-noir-strong prose-a:underline-offset-[3px] hover:prose-a:decoration-noir-text
      prose-code:before:content-none prose-code:after:content-none
      [&_:not(pre)>code]:text-noir-text [&_:not(pre)>code]:bg-noir-raised [&_:not(pre)>code]:border [&_:not(pre)>code]:border-noir-line [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:rounded-sm [&_:not(pre)>code]:font-normal
      prose-pre:bg-noir-panel prose-pre:border prose-pre:border-noir-line prose-pre:rounded-sm
      prose-img:rounded-sm prose-img:border prose-img:border-noir-line
      prose-figcaption:text-noir-subtle prose-figcaption:text-[13px]
      prose-blockquote:border-noir-strong prose-blockquote:text-noir-muted prose-blockquote:font-normal
      prose-hr:border-noir-line
      prose-th:text-noir-subtle prose-th:font-semibold prose-td:text-noir-body
      prose-thead:border-noir-line prose-tr:border-noir-line
    ">
      {/* @ts-expect-error Async Server Component */}
      <MDXRemote
        source={source}
        components={{ img: LightboxImage, LightboxImage, ExpandableCard, PlaygroundEmbed, a: ArticleLink }}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [[rehypePrettyCode, { theme: 'github-dark-dimmed', keepBackground: false }]],
          },
        }}
      />
    </div>
  );
}
