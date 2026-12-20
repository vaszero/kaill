import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import TopicCard from '@/components/TopicCard';
import ProcessSteps from '@/components/ProcessSteps';
import InstructorGrid from '@/components/InstructorGrid';
import InquiryForm from '@/components/forms/InquiryForm';
import NeedsCheck from '@/components/NeedsCheck';
import { dispatchTopics, dispatchAudiences, dispatchFormats } from '@/data/dispatchTopics';
import { site } from '@/data/site';

// 「교육 제안서 요청」 — 문의 폼에 요청 문구를 미리 채움 (전체 이동이라 <a> 사용)
const proposalHref = `/dispatch/?plan=${encodeURIComponent('[교육 제안서 요청] 내부 결재용 강의 구성안과 견적서를 받고 싶습니다.')}#inquiry`;
const tel = `tel:${site.phone.replace(/-/g, '')}`;
import ReviewList from '@/components/reviews/ReviewList';
import FieldVoices from '@/components/FieldVoices';

export const metadata: Metadata = {
  title: 'AI 강사 섭외·출강 | 강원 원주 본부 · 전국 출강',
  description:
    'AI 강사 섭외는 한국AI평생교육협회. 강원 원주 본부의 협회 강사진이 강원은 물론 전국 기업·공공기관·복지기관·학교에 출강합니다. 생성형 AI 실무, 직무별 AI 활용, 노코드 자동화 등 맞춤 교육을 원스톱으로 제공합니다.',
  alternates: { canonical: '/dispatch/' },
};

export default function DispatchPage() {
  return (
    <>
      <PageHero
        eyebrow="B2B"
        title="강사 출강"
        desc="강사 섭외 부담 없이 협회에 일임하세요. 검증된 강사를 매칭해 기관 맞춤 AI 교육을 진행합니다."
      />

      {/* 출강 분야·주제 */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="Topics"
            title="출강 분야 · 주제"
            desc="단순 툴 교육이 아닌, 현장에 적용 가능한 실무 역량을 다룹니다."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dispatchTopics.map((t) => (
              <TopicCard key={t.title} topic={t} />
            ))}
          </div>
        </div>
      </section>

      {/* 교육 시간 구성 */}
      <section className="border-t border-navy-100 bg-white py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Formats"
            title="교육 시간 구성"
            desc="짧은 특강부터 여러 회차 과정까지, 인원과 교육장 환경에 맞춰 조정합니다. 대면·온라인(실시간) 모두 가능합니다."
          />
          <div className="mt-10 overflow-x-auto rounded-xl border border-navy-100">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-navy-50 text-navy-700">
                <tr>
                  <th className="px-5 py-3 font-semibold">시간</th>
                  <th className="px-5 py-3 font-semibold">형태</th>
                  <th className="px-5 py-3 font-semibold">이런 조직에 맞아요</th>
                  <th className="px-5 py-3 font-semibold">수강생이 가져가는 것</th>
                </tr>
              </thead>
              <tbody>
                {dispatchFormats.map((f) => (
                  <tr key={f.name} className="border-t border-navy-100 align-top">
                    <td className="whitespace-nowrap px-5 py-4 text-base font-bold text-accent-dark">{f.time}</td>
                    <td className="whitespace-nowrap px-5 py-4 font-semibold text-navy-950">{f.name}</td>
                    <td className="px-5 py-4 leading-relaxed text-navy-600">{f.fit}</td>
                    <td className="px-5 py-4 leading-relaxed text-navy-600">{f.take}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-navy-400">교육비는 시간·인원·주제에 따라 개별 견적으로 안내드립니다.</p>
        </div>
      </section>

      {/* 담당자용 교육 수요 진단 */}
      <section id="check" className="scroll-mt-28 bg-navy-50 py-16 sm:py-20">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
            <SectionHeading
              eyebrow="Check"
              title="어떤 교육이 맞을지 모르겠다면, 1분 진단"
              desc="교육 담당자가 네 가지 질문에 답하면 맞는 교육 수준과 시간을 추천해 드립니다. 결과는 문의 칸에 그대로 채워져 상담이 빨라집니다."
            />
            <NeedsCheck />
          </div>
        </div>
      </section>

      {/* 출강 대상 */}
      <section className="bg-navy-50 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Audience" title="출강 대상" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dispatchAudiences.map((a) => (
              <div key={a.title} className="card h-full">
                <h3 className="text-base font-semibold text-navy-950">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-500">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 진행 프로세스 */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="Process"
            title="진행 프로세스"
            desc="문의부터 제안서·견적, 교육 후 마무리까지 협회가 함께합니다."
          />
          <div className="mt-10">
            <ProcessSteps />
          </div>
          <div className="mt-8 flex flex-col items-start gap-3 rounded-xl border border-accent/30 bg-accent/5 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold text-navy-950">내부 결재용 강의 구성안과 견적서가 필요하신가요?</p>
              <p className="mt-1 text-sm text-navy-500">교육 목적과 대상만 알려 주시면 기관에 맞춘 제안서를 보내 드립니다.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a href={proposalHref} className="btn-primary">교육 제안서 요청</a>
              <a href={tel} className="btn-secondary">전화 상담 {site.phone}</a>
            </div>
          </div>
        </div>
      </section>

      {/* 강사진 소개 */}
      <section className="bg-navy-50 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Instructors"
            title="강사진 소개"
            desc="대기업·공공기관 출강 이력을 갖춘 검증된 강사진."
          />
          <div className="mt-10">
            <InstructorGrid />
          </div>
        </div>
      </section>

      {/* 현장에서 들은 소감 */}
      <FieldVoices />

      {/* 출강 후기 — 수강생이 QR로 직접 남긴 후기 (없으면 숨김) */}
      <ReviewList />

      {/* 출강 문의 폼 (최우선 전환) */}
      <section id="inquiry" className="scroll-mt-28 border-t border-navy-100 bg-navy-50/70 py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <span className="block text-xs font-bold uppercase tracking-[0.16em] text-accent-dark">Inquiry</span>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-navy-950 sm:text-[28px]">출강 문의하기</h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-navy-500">
              간단한 정보만 남겨주시면 담당자가 영업일 기준 1~2일 내 연락드립니다.
              교육 목적·대상만 알려주셔도 최적의 강사를 매칭해 제안드립니다.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-navy-700">
              <li>· 강사 섭외·매칭을 협회가 일임</li>
              <li>· 기관 맞춤 커리큘럼 제안</li>
              <li>· 온·오프라인 모두 진행 가능</li>
            </ul>
            <a href={tel} className="mt-6 inline-flex items-center gap-2 rounded-lg border border-navy-200 bg-white px-4 py-3 text-navy-900 hover:border-accent">
              <span className="text-sm text-navy-500">급하시면 전화 상담</span>
              <span className="text-lg font-bold">{site.phone}</span>
            </a>
          </div>
          <div className="rounded-xl border border-navy-100 bg-white p-6 shadow-card sm:p-8">
            <InquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
