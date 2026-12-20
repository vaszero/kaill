import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { news, type NewsBlock } from '@/data/news';
import YouTubeEmbed from '@/components/YouTubeEmbed';

// 본문(body)이 있거나 영상(youtubeId)이 있는 항목을 상세 페이지로 생성
const articles = news.filter((n) => (n.body && n.body.length > 0) || n.youtubeId);

export function generateStaticParams() {
  return articles.map((n) => ({ id: n.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const item = news.find((n) => n.id === params.id);
  if (!item) return {};
  return {
    title: item.title,
    description: item.excerpt,
    alternates: { canonical: `/news/${item.id}/` },
    openGraph: {
      title: item.title,
      description: item.excerpt,
      url: `/news/${item.id}/`,
      ...(item.cover && !item.cover.endsWith('.svg') ? { images: [item.cover] } : {}),
    },
  };
}

const badgeStyle: Record<string, string> = {
  공지: 'bg-navy-100 text-navy-700',
  언론보도: 'bg-amber-100 text-amber-800',
  출강소식: 'bg-accent/12 text-accent-dark',
  칼럼: 'bg-navy-50 text-navy-600 ring-1 ring-inset ring-navy-200',
};

function Block({ block }: { block: NewsBlock }) {
  switch (block.type) {
    case 'lead':
      return <p className="mb-6 text-lg font-medium leading-relaxed text-navy-900">{block.text}</p>;
    case 'heading':
      return (
        <h2 className="mb-3 mt-10 border-l-[3px] border-accent pl-3.5 text-xl font-bold leading-snug text-navy-950">
          {block.text}
        </h2>
      );
    case 'quote':
      return (
        <blockquote className="my-7 border-l-[3px] border-accent pl-5 text-lg font-semibold leading-relaxed text-navy-900">
          {block.text}
        </blockquote>
      );
    case 'cta':
      return (
        <div className="mt-9 rounded-xl border border-accent/50 bg-accent/[0.08] p-5 text-[15px] leading-relaxed text-navy-800">
          {block.text}
        </div>
      );
    case 'image':
      return (
        <figure className="my-7">
          <Image src={block.src} alt={block.caption ?? ''} width={1400} height={933} className="h-auto w-full rounded-xl" />
          {block.caption && <figcaption className="mt-2 text-center text-xs text-navy-400">{block.caption}</figcaption>}
        </figure>
      );
    case 'video':
      return (
        <figure className="my-7">
          <video
            src={block.src}
            poster={block.poster}
            className="h-auto w-full rounded-xl"
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="metadata"
            aria-label={block.caption ?? ''}
          />
          {block.caption && <figcaption className="mt-2 text-center text-xs text-navy-400">{block.caption}</figcaption>}
        </figure>
      );
    default:
      return <p className="mb-5 leading-[1.9] text-navy-700">{block.text}</p>;
  }
}

export default function NewsDetailPage({ params }: { params: { id: string } }) {
  const item = news.find((n) => n.id === params.id);
  if (!item || !((item.body && item.body.length) || item.youtubeId)) notFound();

  const dateFmt = item.dateLabel ?? (item.date ? item.date.replace(/-/g, '. ') + '.' : null);

  return (
    <article className="section">
      <div className="mx-auto max-w-2xl px-5">
        <Link href="/news/" className="text-sm text-navy-500 transition hover:text-accent-dark">
          ← 소식·활동
        </Link>

        <div className="mt-5 flex items-center gap-2">
          <span className={`rounded px-2 py-0.5 text-xs font-medium ${badgeStyle[item.category]}`}>
            {item.category}
          </span>
          {dateFmt && <time className="text-xs text-navy-400">{dateFmt}</time>}
        </div>

        <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-navy-950 [text-wrap:balance] sm:text-[40px]">
          {item.title}
        </h1>
        {item.deck && <p className="mt-2 text-base font-semibold text-navy-600">{item.deck}</p>}
        {item.author && (
          <p className="mt-4 border-b-2 border-navy-200 pb-6 text-sm text-navy-500">{item.author}</p>
        )}
        {item.sourceUrl && (
          <p className="mt-4 border-b-2 border-navy-200 pb-6 text-sm text-navy-500">
            {item.source && <span className="font-medium text-navy-700">{item.source}</span>}
            {item.source && ' · '}
            <a
              href={item.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent-dark underline underline-offset-2 hover:text-accent"
            >
              원문 기사 보기 ↗
            </a>
          </p>
        )}

        {item.youtubeId && (
          <div className="mt-8">
            <YouTubeEmbed id={item.youtubeId} title={item.title} wide={item.youtubeWide} />
          </div>
        )}

        {item.cover && (
          <figure className="mt-8">
            {item.coverContain ? (
              <div className="flex justify-center rounded-xl bg-navy-50 p-6">
                <Image
                  src={item.cover}
                  alt={item.title}
                  width={329}
                  height={466}
                  className="h-auto max-h-[440px] w-auto rounded-md shadow-md"
                />
              </div>
            ) : (
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-navy-50">
                <Image
                  src={item.cover}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
              </div>
            )}
            {item.coverCaption && (
              <figcaption className="mt-2 text-center text-xs text-navy-400">{item.coverCaption}</figcaption>
            )}
          </figure>
        )}

        {/* 본문이 없는 항목(영상 등)은 요약문을 안내 문단으로 표시 */}
        {!(item.body && item.body.length > 0) && item.excerpt && (
          <p className="mt-8 text-[17px] leading-relaxed text-navy-700">{item.excerpt}</p>
        )}

        {item.body && item.body.length > 0 && (
          <div className="mt-8 text-[17px]">
            {item.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>
        )}

        {/* 저자 · 협회 소개 (영상 항목은 개인 저자 표기 없이 CTA만) */}
        {!item.youtubeId && (
        <div className="mt-12 rounded-xl border border-navy-200 bg-navy-50 p-5">
          <div className="text-sm font-bold text-navy-900">정경 · 한국AI평생교육협회 협회장 · 온티어 기업교육연구소 소장</div>
          <div className="mt-0.5 text-xs text-navy-500">
            바스제로 컨설팅 대표 · 한국복지사이버대학교 특임교수 · 한국폴리텍대학 AI 강사
          </div>
          <p className="mt-3 border-t border-navy-200 pt-3 text-xs leading-relaxed text-navy-500">
            <b className="text-accent-dark">한국AI평생교육협회</b>는 검증된 AI 교육 강사를 기업·공공기관·학교에
            연결하고, 강사양성과정을 통해 현장에 투입 가능한 강사를 배출합니다.
          </p>
        </div>
        )}

        <div className="mt-8">
          <Link href="/contact/" className="btn-primary">
            출강·교육 문의하기 →
          </Link>
        </div>
      </div>
    </article>
  );
}
