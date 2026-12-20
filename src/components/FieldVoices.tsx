import { testimonials } from '@/data/records';

// 「현장에서 들은 소감」 — 강의 현장에서 협회장이 직접 듣고 정리한 수강생 소감 (없으면 숨김)
export default function FieldVoices({ tone = 'white' }: { tone?: 'white' | 'tint' }) {
  if (testimonials.length === 0) return null;
  return (
    <section className={`section border-t border-navy-100 ${tone === 'tint' ? 'bg-navy-50/70' : ''}`}>
      <div className="container-x">
        <span className="block text-xs font-bold uppercase tracking-[0.16em] text-accent-dark">Voices</span>
        <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-navy-950 sm:text-[28px]">현장에서 들은 소감</h2>
        <p className="mt-2 text-[15px] text-navy-500">강의가 끝난 뒤 수강생에게 직접 들은 말을 협회가 뜻 그대로 정리했습니다.</p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.quote} className="flex flex-col rounded-xl border border-navy-100 bg-white p-6 shadow-sm">
              <span aria-hidden className="text-4xl font-bold leading-none text-accent/50">“</span>
              <p className="mt-1 flex-1 text-[15.5px] leading-relaxed text-navy-800">{t.quote}</p>
              <p className="mt-4 border-t border-navy-100 pt-3 text-sm font-semibold text-navy-500">{t.author}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-navy-400">※ 현장에서 들은 소감 · 협회 정리 (이름은 밝히지 않습니다)</p>
      </div>
    </section>
  );
}
