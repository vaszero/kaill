import { site } from '@/data/site';
import { news } from '@/data/news';

// 새 글 알림용 RSS → /rss.xml (네이버 서치어드바이저 「RSS 제출」에 등록)
export const dynamic = 'force-static';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

// 날짜가 없으면 넣지 않음 (RSS 날짜는 RFC 822 형식, 한국 시간 오전 9시 기준)
const rfc822 = (d?: string) => (d ? new Date(`${d}T09:00:00+09:00`).toUTCString() : undefined);

export function GET() {
  const base = site.url;
  const items = news
    .filter((n) => (n.body && n.body.length > 0) || n.youtubeId || n.sourceUrl)
    .slice(0, 50)
    .map((n) => {
      const hasPage = (n.body && n.body.length > 0) || n.youtubeId;
      const link = hasPage ? `${base}/news/${n.id}/` : (n.sourceUrl as string);
      const date = rfc822(n.date);
      return [
        '    <item>',
        `      <title>${esc(n.title)}</title>`,
        `      <link>${esc(link)}</link>`,
        `      <guid isPermaLink="true">${esc(link)}</guid>`,
        `      <description>${esc(n.excerpt)}</description>`,
        `      <category>${esc(n.category)}</category>`,
        date ? `      <pubDate>${date}</pubDate>` : '',
        n.cover ? `      <enclosure url="${esc(base + n.cover)}" type="image/jpeg" length="0" />` : '',
        '    </item>',
      ]
        .filter(Boolean)
        .join('\n');
    });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(site.name)} 소식 · 출강 후기 · 칼럼</title>
    <link>${base}/news/</link>
    <atom:link href="${base}/rss.xml" rel="self" type="application/rss+xml" />
    <description>${esc(site.description)}</description>
    <language>ko</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items.join('\n')}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
