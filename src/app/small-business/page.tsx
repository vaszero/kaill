import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import NewsCard from '@/components/NewsCard';
import InstructorCard from '@/components/InstructorCard';
import CtaBanner from '@/components/CtaBanner';
import JsonLd from '@/components/JsonLd';
import { news } from '@/data/news';
import { instructors } from '@/data/instructors';
import { site } from '@/data/site';

const pageTitle = '소상공인 AI 마케팅 교육 | 원주·강원 자영업자 AI 활용 특강';
const pageDesc =
  '한국AI평생교육협회는 원주·강원과 전국의 소상공인연합회·상인회·창업지원기관·사업가 모임에 소상공인 AI 마케팅 교육을 출강합니다. 네이버 플레이스·블로그·스레드·인스타그램 홍보, 리뷰 답글, AI 검색 노출까지 사장님이 직접 해 보는 실습형 교육입니다.';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDesc,
  alternates: { canonical: '/small-business/' },
  openGraph: { title: pageTitle, description: pageDesc, url: '/small-business/' },
};

// 소상공인·자영업자 대상 출강 소식
const sbRe = /소상공인|자영업|사업가|상인회|1인 기업|가게/;
const byDateDesc = (a: { date?: string }, b: { date?: string }) =>
  (b.date ?? '0000-00-00').localeCompare(a.date ?? '0000-00-00');
const sbNews = news
  .filter((n) => !n.hidden && (n.category === '출강소식' || n.category === '칼럼'))
  .filter((n) => sbRe.test(`${n.title} ${n.deck ?? ''} ${n.excerpt}`))
  .sort(byDateDesc)
  .slice(0, 6);

const sbInstructors = instructors.filter((i) => ['정경', '윤영호', '박연제'].includes(i.name));

const audiences = [
  '소상공인연합회·상인회·전통시장',
  '소상공인 지원센터·창업지원기관',
  '지자체·경제진흥 기관의 소상공인 교육',
  '여성 사업가·청년 창업 모임',
  '프랜차이즈 가맹점주 교육',
  '1인 기업·온라인 셀러',
];

const topics = [
  {
    title: '네이버 플레이스·블로그 홍보',
    desc: '가게 소개, 소식, 블로그 글을 AI로 초안을 만들고 사장님 말투로 다듬는 법. 검색되는 제목·키워드 고르기까지.',
  },
  {
    title: '스레드·인스타그램 운영',
    desc: '매일 올릴 글감 정하기, 사진 한 장으로 게시물 만들기, 바쁜 날에도 이어 가는 운영 루틴.',
  },
  {
    title: '리뷰 답글·고객 응대',
    desc: '손님 후기와 문의에 쓰는 답글 초안을 AI로 빠르게 만들고, 불만 후기에 차분하게 답하는 문장 연습.',
  },
  {
    title: '메뉴·상품 문구와 홍보물',
    desc: '메뉴판·상품 설명·이벤트 문구 작성, 캔바와 AI로 전단·카드뉴스 직접 만들기.',
  },
  {
    title: 'AI 검색에 우리 가게 보이게 하기 (AEO)',
    desc: 'ChatGPT·제미나이 같은 AI가 가게를 추천할 때 무엇을 보는지, 지금 바로 고칠 수 있는 정보 정리법. 협회장 저서 《AI가 먼저 추천하는 가게는 무엇이 다른가》 내용을 바탕으로 합니다.',
  },
  {
    title: '사장님 업무 줄이기',
    desc: '매출·재고 정리, 공지·안내문, 직원 교육 자료 등 반복 업무를 AI에게 맡기는 기본 방법.',
  },
];

const formats = [
  { time: '1~2시간', name: '특강', fit: '연합회 총회·모임·워크숍', take: 'AI 홍보 기본과 바로 쓰는 문구 몇 개' },
  { time: '3~4시간', name: '반일 실습', fit: '지원센터·기관 교육', take: '내 가게 소개 글·게시물·리뷰 답글 완성' },
  { time: '2회 이상', name: '여러 회차 과정', fit: '창업·역량강화 사업', take: '채널 운영 루틴과 한 달 치 글감' },
];

const faqs = [
  {
    q: '컴퓨터를 잘 못하는 사장님도 따라올 수 있나요?',
    a: '네. 처음 쓰시는 분도 따라오실 수 있게 한 단계씩 화면을 보며 진행하고, 실습 중에는 자리마다 찾아가 하나씩 함께 짚어 드립니다. 노트북을 가져오시면 가장 편합니다.',
  },
  {
    q: '우리 업종에 맞춰서 해 주나요?',
    a: '네. 음식점·카페·미용·학원·병의원·매장 등 수강하시는 분들의 업종을 미리 받아, 실습 예시를 그 업종의 실제 장면으로 바꿔 진행합니다.',
  },
  {
    q: '강원 밖에서도 출강하나요?',
    a: '협회 본부는 강원 원주에 있고, 협회 강사진이 전국에 출강합니다. 원주·춘천·강릉 등 강원 지역은 일정 조율이 특히 빠릅니다.',
  },
  {
    q: '지원 사업 결과 보고에 필요한 서류도 받을 수 있나요?',
    a: '교육 제안서와 견적서를 내부 결재용으로 드리고, 세금계산서 등 지출 증빙은 협회장이 운영하는 바스제로컨설팅 명의로 발행해 드립니다.',
  },
];

const inquiryHref = `/dispatch/?plan=${encodeURIComponent('[소상공인 AI 마케팅 교육 문의] 대상·인원·희망 시간을 적어 주세요.')}#inquiry`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: '소상공인 AI 마케팅 교육',
      serviceType: '소상공인·자영업자 AI 마케팅 교육 출강',
      provider: { '@type': 'Organization', name: site.name, url: site.url },
      areaServed: ['원주', '강원특별자치도', '대한민국'],
      description: pageDesc,
      url: `${site.url}/small-business/`,
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function SmallBusinessPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow="Small Business"
        title="소상공인 AI 마케팅 교육"
        desc="장사하느라 홍보할 시간이 없는 사장님께 AI는 월급 없는 직원입니다. 가게 홍보 글, 리뷰 답글, 게시물을 그 자리에서 직접 만들어 가는 실습형 교육을 원주·강원과 전국에 출강합니다."
      />

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="For" title="교육 대상" />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((a) => (
              <li key={a} className="card py-4 text-sm font-semibold text-navy-900">
                {a}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-navy-500">
            출강 기관 예 · 원주 소상공인연합회, 원주 혁신도시상인회, 원주 여성사업가 모임
          </p>
        </div>
      </section>

      <section className="bg-navy-50 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Curriculum"
            title="교육 내용"
            desc="이론보다 내 가게에 바로 쓰는 것부터. 교육이 끝나면 사장님 손에 완성한 글과 게시물이 남습니다."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {topics.map((t) => (
              <div key={t.title} className="card h-full">
                <h3 className="text-base font-semibold text-navy-950">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-500">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Format" title="교육 시간 구성" />
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[560px] border-t-2 border-navy-900 text-left text-sm">
              <thead>
                <tr className="border-b border-navy-200 text-navy-500">
                  <th className="py-3 pr-4 font-semibold">시간</th>
                  <th className="py-3 pr-4 font-semibold">구성</th>
                  <th className="py-3 pr-4 font-semibold">이런 자리에</th>
                  <th className="py-3 font-semibold">가져가는 것</th>
                </tr>
              </thead>
              <tbody>
                {formats.map((f) => (
                  <tr key={f.name} className="border-b border-navy-100">
                    <td className="py-4 pr-4 font-bold text-navy-950">{f.time}</td>
                    <td className="py-4 pr-4 font-semibold text-navy-900">{f.name}</td>
                    <td className="py-4 pr-4 text-navy-600">{f.fit}</td>
                    <td className="py-4 text-navy-600">{f.take}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-navy-50 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Instructors"
            title="소상공인 교육 강사진"
            desc="정경 협회장을 비롯해 자영업자 마케팅 컨설팅과 소상공인 콘텐츠 강의를 해 온 강사가 맡습니다."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {sbInstructors.map((ins) => (
              <InstructorCard key={ins.name} instructor={ins} />
            ))}
          </div>
        </div>
      </section>

      {sbNews.length > 0 && (
        <section className="section">
          <div className="container-x">
            <SectionHeading eyebrow="Cases" title="소상공인 교육 사례와 칼럼" />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {sbNews.map((n) => (
                <NewsCard key={n.id} item={n} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-navy-50 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="FAQ" title="자주 묻는 질문" />
          <dl className="mt-8 divide-y divide-navy-200 border-t-2 border-navy-900">
            {faqs.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="font-semibold text-navy-950">{f.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-navy-600">{f.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-sm text-navy-500">
            강원 지역 교육은{' '}
            <Link href="/gangwon/" className="font-semibold text-accent-dark hover:underline">
              원주·강원 AI 교육
            </Link>
            , 기관 임직원 교육은{' '}
            <Link href="/dispatch/" className="font-semibold text-accent-dark hover:underline">
              강사 출강
            </Link>
            에서 볼 수 있습니다. 교육 문의 {site.phone}
          </p>
        </div>
      </section>

      <CtaBanner
        title="소상공인 AI 마케팅 교육 문의"
        desc="대상과 인원, 희망 시간만 알려 주시면 업종에 맞춘 구성안을 보내 드립니다."
        ctaLabel="교육 문의하기"
        ctaHref={inquiryHref}
      />
    </>
  );
}
