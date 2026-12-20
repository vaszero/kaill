'use client';

import { useState } from 'react';

// 담당자용 「5분 교육 수요 진단」 — 답에 따라 교육 수준·시간을 추천하고 문의 폼에 그대로 채워 줌
type Opt = { label: string; score: number };
const questions: { q: string; opts: Opt[] }[] = [
  {
    q: '교육 대상 대부분이 ChatGPT·제미나이 같은 AI를 써 봤나요?',
    opts: [
      { label: '거의 안 써 봤다', score: 0 },
      { label: '몇 번 써 본 정도', score: 1 },
      { label: '업무에 자주 쓴다', score: 2 },
    ],
  },
  {
    q: '기관에서 쓰는 유료 AI 계정이나 사내 AI 도구가 있나요?',
    opts: [
      { label: '없다', score: 0 },
      { label: '일부만 있다', score: 1 },
      { label: '전원 쓸 수 있다', score: 2 },
    ],
  },
  {
    q: '문서·엑셀·보고서 같은 반복 업무를 AI로 줄여 본 적이 있나요?',
    opts: [
      { label: '없다', score: 0 },
      { label: '해 보고 싶다', score: 1 },
      { label: '이미 일부 하고 있다', score: 2 },
    ],
  },
  {
    q: '이번 교육으로 가장 원하는 것은 무엇인가요?',
    opts: [
      { label: 'AI가 뭔지 알고 두려움 없애기', score: 0 },
      { label: '내 업무에 바로 써 보기', score: 1 },
      { label: '업무 자동화·결과물 만들기', score: 2 },
    ],
  },
];

const levels = [
  {
    max: 2,
    name: '입문 특강',
    time: '1~2시간',
    desc: '생성형 AI가 무엇인지, 안전하게 쓰는 법, 오늘 바로 해 보는 기본 질문법. 처음 접하는 분이 많을 때 맞습니다.',
    topic: '생성형 AI 입문·안전한 활용',
  },
  {
    max: 5,
    name: '실무 실습',
    time: '3~4시간',
    desc: '기관 업무 장면으로 문서·보고서·홍보 문구를 직접 만들어 보는 실습. 몇 번 써 본 분이 많을 때 맞습니다.',
    topic: '생성형 AI 실무 활용',
  },
  {
    max: 8,
    name: '심화·자동화 과정',
    time: '하루(6~8시간) 또는 여러 회차',
    desc: '엑셀·문서 자동화, 업무 흐름에 AI 넣기, 부서별 결과물 완성. 이미 AI를 쓰고 있는 조직에 맞습니다.',
    topic: 'AI 업무 자동화·직무 적용',
  },
];

export default function NeedsCheck() {
  const [ans, setAns] = useState<(number | null)[]>(questions.map(() => null));
  const done = ans.every((a) => a !== null);
  const total = ans.reduce<number>((s, a) => s + (a ?? 0), 0);
  const level = levels.find((l) => total <= l.max) ?? levels[levels.length - 1];

  const go = () => {
    const summary = questions.map((q, i) => `· ${q.q} → ${q.opts.find((o) => o.score === ans[i])?.label}`).join('\n');
    const plan = `[교육 수요 진단 결과] 추천: ${level.name} (${level.time})\n${summary}`;
    // 같은 페이지에서도 폼이 새로 채워지도록 전체 이동
    window.location.href = `/dispatch/?plan=${encodeURIComponent(plan)}&topic=${encodeURIComponent(level.topic)}#inquiry`;
  };

  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm sm:p-8">
      <ol className="space-y-6">
        {questions.map((q, i) => (
          <li key={q.q}>
            <p className="font-semibold text-navy-950">
              <span className="mr-2 text-accent-dark">Q{i + 1}</span>
              {q.q}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {q.opts.map((o) => {
                const on = ans[i] === o.score;
                return (
                  <button
                    key={o.label}
                    type="button"
                    onClick={() => setAns((prev) => prev.map((v, j) => (j === i ? o.score : v)))}
                    className={`rounded-full border px-4 py-2 text-sm transition ${
                      on
                        ? 'border-navy-900 bg-navy-900 font-semibold text-white'
                        : 'border-navy-200 text-navy-700 hover:border-navy-400'
                    }`}
                    aria-pressed={on}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-8 rounded-xl bg-navy-50 p-5" aria-live="polite">
        {done ? (
          <>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-dark">추천 교육</p>
            <p className="mt-1 text-lg font-bold text-navy-950">
              {level.name} · {level.time}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-navy-600">{level.desc}</p>
            <button type="button" onClick={go} className="btn-primary mt-4">
              이 결과로 교육 문의하기
            </button>
          </>
        ) : (
          <p className="text-sm text-navy-500">네 가지 질문에 답하면 맞는 교육 수준과 시간을 바로 알려 드립니다.</p>
        )}
      </div>
    </div>
  );
}
