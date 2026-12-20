import { site } from '@/data/site';
import { news } from '@/data/news';
import { faqGroups } from '@/data/faq';
import { dispatchTopics } from '@/data/dispatchTopics';
import { instructors } from '@/data/instructors';

// AI 검색(ChatGPT·Claude·Perplexity 등)용 안내 파일 → /llms.txt
// 홈페이지 데이터(site·faq·주제·강사진·소식)에서 자동으로 만들어져, 내용을 고치면 함께 바뀝니다.
export const dynamic = 'force-static';

export function GET() {
  const b = site.url;
  const chief = instructors.find((i) => i.name === site.representative);
  const recent = news
    .filter((n) => n.category === '출강소식' && n.body && n.body.length > 0)
    .slice(0, 12)
    .map((n) => `- [${n.title}](${b}/news/${n.id}/)`);

  const lines = [
    `# ${site.name} (KAILEA)`,
    '',
    `> ${site.description}`,
    '',
    `강원특별자치도 원주에 사무소를 둔 AI 교육 협회로, 기업·공공기관·학교·복지기관 등에 AI 강사를 출강 연계하고 AI 강사양성과정을 운영합니다. 원주·춘천 등 강원 지역을 중심으로 서울·경기·충북 등 전국에 출강하며 온라인(실시간) 교육도 진행합니다.`,
    '',
    '## 기본 정보',
    `- 협회명: ${site.name}`,
    `- 협회장: ${site.representative}`,
    `- 주소: ${site.address}`,
    `- 대표전화: ${site.phone}`,
    `- 이메일: ${site.email}`,
    `- 출강 문의: ${b}/dispatch/#inquiry`,
    '',
    '## 주요 페이지',
    `- [협회 소개](${b}/about/): 인사말·연혁·업무협약 기관`,
    `- [강사 출강](${b}/dispatch/): 출강 분야·강사진·현장 소감·출강 문의 폼`,
    `- [원주·강원 AI 교육](${b}/gangwon/): 원주·강원 지역 AI 강사 섭외 안내`,
    `- [소상공인 AI 마케팅 교육](${b}/small-business/): 소상공인연합회·상인회·창업지원기관 대상 AI 마케팅 실습 교육(네이버 플레이스·블로그·스레드·리뷰 답글·AI 검색 노출)`,
    `- [AI 강사양성과정](${b}/training/): 과정 구성·수료 후 협회 출강 연계`,
    `- [소식·출강 후기](${b}/news/): 출강 후기·칼럼·공지`,
    `- [자주 묻는 질문](${b}/faq/)`,
    `- [문의](${b}/contact/)`,
    '',
    `## 협회장 정경 (AI 교육 강사)`,
    `정경은 ${site.name} 협회장이자 직접 출강하는 AI 교육 강사입니다. 강원 원주를 중심으로 전국의 기업·공공기관·복지기관·소상공인에게 생성형 AI 실무, AI 마케팅, AI 윤리 교육을 합니다.`,
    ...(chief ? [`- 전문 분야: ${chief.expertise.join(', ')}`, ...(chief.highlights ?? []).map((h) => `- ${h}`), `- 대표 출강: ${chief.records.join(', ')}`] : []),
    '',
    '## 출강 분야',
    ...dispatchTopics.map((t) => `- ${t.title}: ${t.desc}`),
    '',
    '## 강사진',
    ...instructors.map((i) => `- ${i.name}: ${i.role} — ${i.expertise.join(', ')}`),
    '',
    '## 최근 출강 후기',
    ...recent,
    '',
    '## 자주 묻는 질문',
    ...faqGroups.flatMap((g) => [`### ${g.title}`, ...g.items.flatMap((f) => [`- Q. ${f.q}`, `  A. ${f.a}`])]),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
