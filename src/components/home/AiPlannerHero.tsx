'use client';

import { useEffect, useRef } from 'react';
import { site } from '@/data/site';
import { stats } from '@/data/records';
import './aiPlanner.css';

// 첫 화면 「AI 강의 설계실」
// 대상·시간·주제를 고르면 아기 AI 셋이 강의 블록을 쌓고, 예시 구성안 + 출강 문의(구성 미리 채움)로 연결.
// 3D는 넓은 화면에서만 켜고, 휴대폰에서는 고르기·결과 카드만 보여 줍니다.
const ORGS = ['공공기관', '기업', '병원·의료', '복지·노인일자리', '청년·대학', '소상공인'];
const TIMES = ['2시간 특강', '4시간 실습', '2회 과정'];
const TOPICS = ['문서·보고서', '업무 자동화', '홍보물·영상', '바이브 코딩', 'AI 첫걸음'];
const UNSURE = '잘 모르겠어요';

const consultHref =
  '/dispatch/?' +
  new URLSearchParams({ plan: '[구성 상담 요청] 어떤 교육 구성이 좋을지 먼저 상담받고 싶어요.' }).toString() +
  '#inquiry';

function Opts({ k, items, unsure }: { k: string; items: string[]; unsure?: boolean }) {
  return (
    <div className="opts" data-k={k}>
      {items.map((t, i) => (
        <button key={t} type="button" className={`opt${i === 0 ? ' on' : ''}`}>
          {t}
        </button>
      ))}
      {unsure && (
        <button type="button" className="opt unsure">
          {UNSURE}
        </button>
      )}
    </div>
  );
}

export default function AiPlannerHero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let stop: (() => void) | undefined;
    let cancelled = false;
    const use3D = window.innerWidth >= 900 && !!document.createElement('canvas').getContext('webgl2');
    import('./aiPlannerScene').then(({ startPlanner }) => {
      if (!cancelled) stop = startPlanner(root, use3D);
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  const tel = site.phone ? `tel:${site.phone.replace(/-/g, '')}` : '/contact/';

  return (
    <section className="relative">
      <div className="aph" ref={ref}>
        <div id="aph-scene" aria-hidden />
        <div id="aph-labels" aria-hidden />
        <div className="aph-wrap container-x">
          <div className="aph-copy">
            <span className="aph-eyebrow">
              <i />
              전국 기업·공공기관 AI 교육 출강 · 강원 원주 본부
            </span>
            <h1>
              <span className="sr-only">한국AI평생교육협회 — 강원 원주 AI 교육 협회, 전국 AI 강사 출강. </span>
              우리 기관에 맞는 AI 교육,
              <br />
              <em>AI가 먼저 설계해 드립니다</em>
            </h1>
            <p className="lead">
              대상과 시간, 원하는 주제를 고르면
              <br />
              협회 강의 방식대로 맞춤 강의 구성안이 바로 나옵니다.
            </p>

            <div className="picker" id="aph-picker">
              <div className="row">
                <span className="lab">교육 대상</span>
                <Opts k="org" items={ORGS} />
              </div>
              <div className="row">
                <span className="lab">교육 시간</span>
                <Opts k="time" items={TIMES} unsure />
              </div>
              <div className="row">
                <span className="lab">원하는 주제</span>
                <Opts k="topic" items={TOPICS} unsure />
              </div>
              <button type="button" className="aph-cta go" id="aph-go">
                AI로 맞춤 강의안 만들기 →
              </button>
              <a className="consult" href={consultHref}>
                구성을 정하기 어려우세요? <b>협회장에게 구성부터 상담받기 →</b>
              </a>
            </div>

            <div className="result" id="aph-result" aria-live="polite">
              <span className="tag" id="aph-rTag" />
              <h3 id="aph-rTitle" />
              <ol id="aph-rList" />
              <p className="meta" id="aph-rMeta" />
              <div className="acts">
                <a className="aph-cta" id="aph-rCta" href="/dispatch/#inquiry">
                  이 구성으로 출강 문의 →
                </a>
                <a className="again" href={tel}>
                  전화로 구성 상담
                </a>
                <button type="button" className="again" id="aph-again">
                  다시 고르기
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="log" id="aph-log" aria-hidden>
          <b>AI 설계 기록</b>
          <p className="dim">› 대상·시간·주제를 고르면 설계를 시작해요</p>
        </div>
      </div>

      {/* 실적 지표 */}
      <div className="container-x relative -mt-10 sm:-mt-12" style={{ zIndex: 4 }}>
        <dl className="grid grid-cols-2 overflow-hidden rounded-xl border border-navy-100 bg-white shadow-card lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse px-4 py-5 text-center sm:py-6 ${i % 2 === 1 ? 'border-l border-navy-100' : ''} ${
                i >= 2 ? 'border-t border-navy-100 lg:border-t-0' : ''
              } ${i === 2 ? 'lg:border-l' : ''}`}
            >
              <dt className="mt-1 block text-xs text-navy-500 sm:text-sm">{s.label}</dt>
              <dd className="text-2xl font-bold text-navy-900 sm:text-[28px]">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-right text-[11px] text-navy-400">협회 대표 강사진 실적 기준</p>
      </div>
    </section>
  );
}
