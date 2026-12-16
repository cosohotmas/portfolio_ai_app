import { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Compass,
  Flame,
  FlaskConical,
  GitBranch,
  GraduationCap,
  Layers,
  Users,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CORE_TRAITS, EDUCATION_EXPERIENCE } from '../data/portfolioData';

function renderTraitIcon(index: string, active: boolean) {
  const iconClass = `w-5 h-5 transition-colors duration-200 ${
    active
      ? 'text-[#0E7490] dark:text-[#22D3EE]'
      : 'text-zinc-600 dark:text-zinc-400 group-hover:text-[#0E7490] dark:group-hover:text-[#22D3EE]'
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
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto space-y-3 mb-10"
        >
          <div className="inline-flex items-center justify-center px-3.5 py-1 rounded-full border border-[#0E7490]/30 dark:border-[#22D3EE]/35 bg-[#0E7490]/[0.08] dark:bg-[#22D3EE]/10 text-[11px] font-semibold tracking-wider text-[#0E7490] dark:text-[#22D3EE] uppercase">
            CORE IDENTITY &amp; PHILOSOPHY
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 break-keep">
            개발자로서의 5가지 핵심 키워드
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 break-keep">
            AI 파이프라인 설계부터 사용자의 실제 경험까지, 프로덕트의 완성도를 지키는 제 가치관과 문제 해결 역량을 표현합니다.
          </p>
        </motion.div>

        {/* Balanced 3 + 2 Bento Grid (Zero orphan cards on desktop) */}
        <div
          role="tablist"
          aria-label="핵심 키워드 5가지 선택"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4"
        >
          {CORE_TRAITS.map((trait, idx) => {
            const isSelected = trait.index === activeTrait.index;
            const spanClass =
              idx < 3
                ? 'lg:col-span-2'
                : idx === 4
                  ? 'sm:col-span-2 lg:col-span-3'
                  : 'lg:col-span-3';
            return (
              <motion.button
                key={trait.index}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedIndex(trait.index)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
                className={`group relative overflow-hidden text-left rounded-2xl border p-5 sm:p-6 flex flex-col justify-between min-h-[215px] transition-shadow duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE] ${spanClass} ${
                  isSelected
                    ? 'border-[#0E7490] bg-gradient-to-br from-white via-[#F0FDFA]/70 to-[#ECFEFF]/90 shadow-[0_12px_32px_-12px_rgba(14,116,144,0.28)] dark:border-[#22D3EE] dark:from-[#161B24] dark:via-[#141922] dark:to-[#111923] dark:shadow-[0_14px_34px_-12px_rgba(34,211,238,0.26)]'
                    : 'border-zinc-200/90 bg-white shadow-[0_2px_10px_-4px_rgba(9,9,11,0.06)] hover:border-[#0E7490]/45 hover:shadow-[0_14px_28px_-14px_rgba(9,9,11,0.14)] dark:border-white/10 dark:bg-[#141418] dark:hover:border-[#22D3EE]/40 dark:hover:shadow-[0_14px_28px_-14px_rgba(0,0,0,0.6)]'
                }`}
              >
                {/* Animated Top Accent Bar */}
                {isSelected && (
                  <motion.div
                    layoutId="activeTraitTopBar"
                    className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0E7490] via-[#06B6D4] to-[#22D3EE]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}

                {isSelected && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#22D3EE]/20 blur-3xl"
                  />
                )}

                <div className="relative space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-all duration-200 group-hover:scale-105 ${
                        isSelected
                          ? 'border-[#0E7490]/35 bg-[#0E7490]/10 shadow-xs dark:border-[#22D3EE]/45 dark:bg-[#22D3EE]/15'
                          : 'border-zinc-200 bg-zinc-50 group-hover:border-[#0E7490]/30 group-hover:bg-[#0E7490]/[0.06] dark:border-white/10 dark:bg-white/[0.04]'
                      }`}
                    >
                      {renderTraitIcon(trait.index, isSelected)}
                    </div>
                    <span
                      className={`font-mono-tabular text-xs font-bold tracking-wider ${
                        isSelected
                          ? 'text-[#0E7490] dark:text-[#22D3EE]'
                          : 'text-zinc-300 dark:text-zinc-600 group-hover:text-zinc-500 dark:group-hover:text-zinc-400'
                      }`}
                    >
                      {trait.index}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <p className="font-mono-tabular text-xs font-semibold text-[#0E7490] dark:text-[#22D3EE]">
                      {trait.hashTag}
                    </p>
                    <h3 className="text-lg sm:text-[19px] font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                      {trait.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400 break-keep">
                      {trait.cardSummary}
                    </p>
                  </div>
                </div>

                <div className="relative mt-5 pt-3 border-t border-zinc-200/80 dark:border-white/10 flex items-center justify-between text-xs font-medium">
                  <span
                    className={
                      isSelected
                        ? 'text-zinc-950 font-semibold dark:text-zinc-100'
                        : 'text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-800 dark:group-hover:text-zinc-200'
                    }
                  >
                    {isSelected ? '상세 내용 표시 중' : '클릭 시 상세 보기'}
                  </span>
                  <ArrowRight
                    className={`w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1 ${
                      isSelected
                        ? 'text-[#0E7490] dark:text-[#22D3EE]'
                        : 'text-zinc-400 dark:text-zinc-500 group-hover:text-[#0E7490] dark:group-hover:text-[#22D3EE]'
                    }`}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Selected Keyword Detail Panel with Smooth AnimatePresence */}
        <div
          role="tabpanel"
          aria-label={`${activeTrait.title} 상세 설명`}
          className="mt-5 rounded-2xl border border-zinc-200/90 dark:border-white/15 bg-white dark:bg-[#141418] p-6 sm:p-8 shadow-[0_8px_28px_-14px_rgba(9,9,11,0.12)] overflow-hidden"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTrait.index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-4 max-w-3xl">
                <div className="w-12 h-12 rounded-xl border border-[#0E7490]/30 dark:border-[#22D3EE]/40 bg-gradient-to-br from-[#0E7490]/10 to-[#22D3EE]/15 flex items-center justify-center shrink-0">
                  {renderTraitIcon(activeTrait.index, true)}
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular">
                    <span className="font-semibold text-[#0E7490] dark:text-[#22D3EE]">
                      {activeTrait.hashTag}
                    </span>
                    <span className="text-zinc-400">/</span>
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                      {activeTrait.title}
                    </span>
                    <span className="text-zinc-400">·</span>
                    <span className="text-zinc-500 dark:text-zinc-400">
                      {activeTrait.englishLabel}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-50 break-keep">
                    {activeTrait.headline}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 break-keep">
                    {activeTrait.description}
                  </p>
                </div>
              </div>

              <div className="lg:max-w-xs w-full rounded-xl border border-[#0E7490]/25 dark:border-[#22D3EE]/25 bg-gradient-to-br from-[#ECFEFF]/80 to-[#F8FAFC] dark:from-[#22D3EE]/[0.08] dark:to-[#141418] p-4 space-y-1.5 shrink-0">
                <p className="text-[11px] font-semibold tracking-wider uppercase text-[#0E7490] dark:text-[#22D3EE]">
                  VERIFIED PROOF
                </p>
                <p className="text-xs sm:text-[13px] font-semibold leading-relaxed text-zinc-900 dark:text-zinc-100 break-keep">
                  {activeTrait.proofMetric}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Part 2: Education & Practical Experience Grid */}
        <div className="mt-16 pt-14 border-t border-zinc-200 dark:border-white/10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
          >
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#0E7490] dark:text-[#22D3EE]">
                Education &amp; Experience
              </p>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 break-keep">
                실전 교육과 현장 경험으로 다진 문제 해결 이력
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-md break-keep">
              AI 심화 교육에서의 모델 실험부터 공공기관 드론 관제, 이커머스 UX·SEO 최적화까지 현장에서 검증한 기록입니다.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {EDUCATION_EXPERIENCE.map((item, idx) => {
              const isEducation = item.type === '교육';
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden rounded-2xl border border-zinc-200/90 dark:border-white/10 bg-white dark:bg-[#141418] p-6 flex flex-col justify-between gap-5 shadow-[0_2px_10px_-4px_rgba(9,9,11,0.06)] hover:border-[#0E7490]/45 hover:shadow-[0_16px_32px_-16px_rgba(14,116,144,0.2)] dark:hover:border-[#22D3EE]/40 dark:hover:shadow-[0_16px_32px_-16px_rgba(34,211,238,0.18)] transition-all duration-200"
                >
                  {/* Hover Gradient Top Accent */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0E7490] via-[#06B6D4] to-[#22D3EE] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  />

                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                            isEducation
                              ? 'border-[#0E7490]/25 bg-[#0E7490]/[0.08] text-[#0E7490] dark:border-[#22D3EE]/30 dark:bg-[#22D3EE]/10 dark:text-[#22D3EE]'
                              : 'border-zinc-200 bg-zinc-100 text-zinc-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-200'
                          }`}
                        >
                          {isEducation ? (
                            <GraduationCap className="w-5 h-5" />
                          ) : (
                            <Briefcase className="w-5 h-5" />
                          )}
                        </div>
                        <div className="space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                            <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                              {item.type}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-tabular">{item.period}</span>
                          </div>
                          <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                            {item.organization}
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold text-[#0E7490] dark:text-[#22D3EE] bg-[#0E7490]/[0.08] dark:bg-[#22D3EE]/10 px-2.5 py-1 rounded-md whitespace-nowrap shrink-0">
                        {item.status}
                      </span>
                    </div>

                    <h4 className="text-base sm:text-[17px] font-bold text-zinc-950 dark:text-zinc-100 leading-snug break-keep group-hover:text-[#0E7490] dark:group-hover:text-[#22D3EE] transition-colors">
                      {item.title}
                    </h4>

                    <p className="text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed break-keep">
                      {item.description}
                    </p>
                  </div>

                  <p className="font-mono-tabular text-[11px] font-medium text-zinc-600 dark:text-zinc-400 pt-3 border-t border-zinc-200/80 dark:border-white/10">
                    {item.skills.join(' · ')}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
