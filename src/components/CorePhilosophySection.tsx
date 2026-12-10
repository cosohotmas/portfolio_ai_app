import { useState } from 'react';
import {
  ArrowRight,
  Compass,
  Flame,
  FlaskConical,
  GitBranch,
  Layers,
  Users,
} from 'lucide-react';
import { CORE_TRAITS, EDUCATION_EXPERIENCE } from '../data/portfolioData';

function renderTraitIcon(index: string, active: boolean) {
  const iconClass = `w-5 h-5 ${
    active ? 'text-[#0891B2] dark:text-[#22D3EE]' : 'text-zinc-500 dark:text-zinc-400'
  }`;

  switch (index) {
    case '01':
      return <FlaskConical className={iconClass} />;
    case '02':
      return <GitBranch className={iconClass} />;
    case '03':
      return <Layers className={iconClass} />;
    case '04':
      return <Users className={iconClass} />;
    case '05':
      return <Flame className={iconClass} />;
    default:
      return <Compass className={iconClass} />;
  }
}

export default function CorePhilosophySection() {
  const [selectedIndex, setSelectedIndex] = useState<string>(CORE_TRAITS[0].index);
  const activeTrait =
    CORE_TRAITS.find((trait) => trait.index === selectedIndex) ?? CORE_TRAITS[0];

  return (
    <section
      id="philosophy"
      className="py-16 lg:py-24 border-b border-zinc-200 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Part 1: Centered Core Identity & 5 Interactive Keyword Cards */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center justify-center px-3.5 py-1 rounded-full border border-[#0891B2]/35 dark:border-[#22D3EE]/35 bg-[#0891B2]/10 dark:bg-[#22D3EE]/10 text-[11px] font-semibold tracking-wider text-[#0891B2] dark:text-[#22D3EE] uppercase">
            CORE IDENTITY &amp; PHILOSOPHY
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            개발자로서의 5가지 핵심 키워드
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
            AI 파이프라인 설계부터 사용자의 실제 경험까지, 프로덕트의 완성도를 지키는 제 가치관과 문제 해결 역량을 표현합니다.
          </p>
        </div>

        {/* 5 Interactive Keyword Cards Grid */}
        <div
          role="tablist"
          aria-label="핵심 키워드 5가지 선택"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
        >
          {CORE_TRAITS.map((trait) => {
            const isSelected = trait.index === activeTrait.index;
            return (
              <button
                key={trait.index}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedIndex(trait.index)}
                className={`group relative overflow-hidden text-left rounded-2xl border p-5 flex flex-col justify-between min-h-[230px] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE] ${
                  isSelected
                    ? 'border-[#0891B2] bg-[#0891B2]/[0.05] shadow-[0_0_24px_rgba(8,145,178,0.16)] dark:border-[#22D3EE] dark:bg-[#131720] dark:shadow-[0_0_26px_rgba(34,211,238,0.2)]'
                    : 'border-zinc-200 bg-white hover:border-zinc-400 dark:border-white/10 dark:bg-[#141418] dark:hover:border-white/25'
                }`}
              >
                {isSelected && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full bg-[#22D3EE]/15 blur-2xl"
                  />
                )}

                <div className="relative space-y-4">
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'border-[#0891B2]/45 bg-[#0891B2]/12 dark:border-[#22D3EE]/50 dark:bg-[#22D3EE]/12'
                        : 'border-zinc-200 bg-zinc-100 dark:border-white/10 dark:bg-white/[0.04]'
                    }`}
                  >
                    {renderTraitIcon(trait.index, isSelected)}
                  </div>

                  <div className="space-y-1.5">
                    <p className="font-mono-tabular text-xs font-semibold text-[#0891B2] dark:text-[#22D3EE]">
                      {trait.hashTag}
                    </p>
                    <h3 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                      {trait.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {trait.cardSummary}
                    </p>
                  </div>
                </div>

                <div className="relative mt-5 pt-3 border-t border-zinc-200/80 dark:border-white/10 flex items-center justify-between text-[11px] font-medium">
                  <span
                    className={
                      isSelected
                        ? 'text-zinc-900 dark:text-zinc-200'
                        : 'text-zinc-500 dark:text-zinc-400'
                    }
                  >
                    클릭 시 상세 보기
                  </span>
                  <ArrowRight
                    className={`w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 ${
                      isSelected
                        ? 'text-[#0891B2] dark:text-[#22D3EE]'
                        : 'text-zinc-400 dark:text-zinc-500'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Keyword Detail Panel */}
        <div
          role="tabpanel"
          aria-label={`${activeTrait.title} 상세 설명`}
          className="mt-5 rounded-2xl border border-zinc-200 dark:border-white/15 bg-white dark:bg-[#141418] p-6 sm:p-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-3xl">
              <div className="w-12 h-12 rounded-xl border border-[#0891B2]/35 dark:border-[#22D3EE]/40 bg-[#0891B2]/10 dark:bg-[#22D3EE]/10 flex items-center justify-center shrink-0">
                {renderTraitIcon(activeTrait.index, true)}
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular">
                  <span className="font-semibold text-[#0891B2] dark:text-[#22D3EE]">
                    {activeTrait.hashTag}
                  </span>
                  <span className="text-zinc-400">/</span>
                  <span className="font-semibold text-zinc-700 dark:text-zinc-200">
                    {activeTrait.title}
                  </span>
                  <span className="text-zinc-400">·</span>
                  <span className="text-zinc-500 dark:text-zinc-400">
                    {activeTrait.englishLabel}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-50">
                  {activeTrait.headline}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {activeTrait.description}
                </p>
              </div>
            </div>

            <div className="lg:max-w-xs w-full rounded-xl border border-[#0891B2]/25 dark:border-[#22D3EE]/25 bg-[#0891B2]/[0.05] dark:bg-[#22D3EE]/[0.06] p-4 space-y-1 shrink-0">
              <p className="text-[11px] font-semibold tracking-wider uppercase text-[#0891B2] dark:text-[#22D3EE]">
                VERIFIED PROOF
              </p>
              <p className="text-xs sm:text-[13px] font-medium leading-relaxed text-zinc-800 dark:text-zinc-200">
                {activeTrait.proofMetric}
              </p>
            </div>
          </div>
        </div>

        {/* Part 2: Education & Practical Experience Grid */}
        <div className="mt-16 pt-14 border-t border-zinc-200 dark:border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#0891B2] dark:text-[#22D3EE]">
                Education &amp; Experience
              </p>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                실전 교육과 현장 경험으로 다진 문제 해결 이력
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
              AI 심화 교육에서의 모델 실험부터 공공기관 드론 관제, 이커머스 UX·SEO 최적화까지 현장에서 검증한 기록입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {EDUCATION_EXPERIENCE.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#141418] p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                      {item.type}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{item.period}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#0891B2] dark:text-[#22D3EE] font-medium">
                      {item.status}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-zinc-950 dark:text-zinc-100 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {item.organization}
                  </p>
                  <p className="text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>

                <p className="font-mono-tabular text-[11px] text-zinc-500 dark:text-zinc-400 pt-3 border-t border-zinc-200/80 dark:border-white/10">
                  {item.skills.join(' · ')}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
