import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: '개인정보처리방침',
  description: `${site.name} 홈페이지 문의(출강·강사양성과정·일반) 접수 시 수집하는 개인정보와 처리 방법을 안내합니다.`,
  alternates: { canonical: '/privacy/' },
};

// 시행일 — 내용을 바꾸면 날짜도 함께 바꿉니다.
const EFFECTIVE = '2026년 12월 20일';

const sections: { h: string; body: React.ReactNode }[] = [
  {
    h: '1. 처리하는 개인정보 항목',
    body: (
      <ul>
        <li>출강 문의: 담당자명, 연락처, 이메일, 요청 내용 (선택) 기관·회사명, 예상 인원, 희망 주제, 희망 일정</li>
        <li>강사양성과정 문의·신청: 이름, 연락처, 이메일, 문의 내용</li>
        <li>일반·제휴 문의: 이름·소속, 이메일, 문의 내용</li>
        <li>출강 후기 작성: 이름·연락처 등 개인정보를 받지 않습니다.</li>
      </ul>
    ),
  },
  {
    h: '2. 처리 목적',
    body: <p>문의 접수 확인, 상담·견적 안내, 교육 일정 조율, 강사양성과정 안내 등 문의에 답변하는 목적으로만 이용합니다. 광고·마케팅 목적으로 이용하지 않습니다.</p>,
  },
  {
    h: '3. 보유 및 이용 기간',
    body: <p>문의 처리(상담·교육 진행)가 끝난 날로부터 1년간 보관한 뒤 지체 없이 파기합니다. 다만 관계 법령에 따라 보관이 필요한 경우 그 기간 동안 보관합니다.</p>,
  },
  {
    h: '4. 제3자 제공',
    body: <p>정보주체의 동의가 있거나 법령에 따른 경우를 제외하고 개인정보를 제3자에게 제공하지 않습니다. 출강이 확정되면 교육을 맡는 협회 소속 강사에게 교육 준비에 필요한 정보(기관명·일정·요청 내용)만 공유합니다.</p>,
  },
  {
    h: '5. 처리 위탁 및 국외 이전',
    body: (
      <>
        <p>문의 내용은 접수·보관을 위해 아래 서비스에 저장됩니다.</p>
        <ul>
          <li>수탁자: Google LLC (Google 스프레드시트·Gmail·Apps Script)</li>
          <li>이전 국가: 미국 등 Google 데이터센터 소재 국가</li>
          <li>이전 시기·방법: 문의 폼 제출 시 네트워크를 통해 전송</li>
          <li>이전 항목: 1번의 문의 항목 / 보유 기간: 3번과 같음</li>
        </ul>
        <p>국외 이전을 원하지 않으시면 폼 대신 대표전화로 문의해 주세요.</p>
      </>
    ),
  },
  {
    h: '6. 파기 절차 및 방법',
    body: <p>보유 기간이 지난 개인정보는 스프레드시트·메일에서 복구할 수 없는 방법으로 삭제합니다.</p>,
  },
  {
    h: '7. 정보주체의 권리',
    body: <p>정보주체는 언제든지 자신의 개인정보 열람·정정·삭제·처리정지를 요청할 수 있으며, 아래 개인정보 보호책임자에게 전화나 이메일로 요청하시면 지체 없이 조치합니다.</p>,
  },
  {
    h: '8. 안전성 확보 조치',
    body: <p>문의 자료는 협회 담당자 계정으로만 열람할 수 있도록 접근을 제한해 관리합니다.</p>,
  },
  {
    h: '9. 쿠키',
    body: <p>이 홈페이지는 방문자를 식별하는 쿠키나 행태 분석 도구를 사용하지 않습니다.</p>,
  },
  {
    h: '10. 개인정보 보호책임자',
    body: (
      <ul>
        <li>성명·직위: {site.representative} 협회장</li>
        <li>연락처: {site.phone} · {site.email}</li>
      </ul>
    ),
  },
  {
    h: '11. 권익 침해 구제',
    body: <p>개인정보 침해에 대한 신고·상담은 개인정보침해신고센터(국번 없이 118, privacy.kisa.or.kr), 개인정보분쟁조정위원회(1833-6972, www.kopico.go.kr)에 문의하실 수 있습니다.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="PRIVACY" title="개인정보처리방침" desc={`${site.name}은 홈페이지 문의로 받은 개인정보를 문의 답변에만 쓰고 안전하게 관리합니다.`} />
      <section className="section">
        <div className="container-x max-w-3xl">
          <div className="space-y-8 text-[15px] leading-relaxed text-navy-700 [&_li]:mt-1 [&_p+p]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
            {sections.map((s) => (
              <div key={s.h}>
                <h2 className="mb-2 text-lg font-bold text-navy-950">{s.h}</h2>
                {s.body}
              </div>
            ))}
            <p className="border-t border-navy-100 pt-6 text-sm text-navy-500">시행일: {EFFECTIVE}</p>
          </div>
        </div>
      </section>
    </>
  );
}
