import { useEffect, useState } from 'react';
import { ArrowRight, Cpu, Pause, Play, Search, Terminal } from 'lucide-react';

type LogLevel = 'INFO' | 'DEBUG' | 'WARN' | 'RESOLVED';

interface FactualTraceEntry {
  id: string;
  timeOffset: string;
  level: LogLevel;
  message: string;
}

const FACTUAL_TRACE_ENTRIES: FactualTraceEntry[] = [
  {
    id: 'trace-jibak-rag',
    timeOffset: '01:02.114',
    level: 'INFO',
    message: '[집밖은여행/RAG] 7대 이동수단 교집합 최소규정 계산 및 공식 약관 출처 매핑 완료',
  },
  {
    id: 'trace-jibak-kg',
    timeOffset: '01:04.480',
    level: 'DEBUG',
    message: '[집밖은여행/KG] 4단계 지식 그래프 노드 동기화: 공식 출처 원문 ↔ 18종 상품·규격 옵션',
  },
  {
    id: 'trace-bam-pcm',
    timeOffset: '01:07.015',
    level: 'INFO',
    message: '[밤의 서재/TTS] /api/story/tts/cache-status 검증 후 24kHz Int16 PCM 스트림 재생',
  },
  {
    id: 'trace-rag-warn',
    timeOffset: '01:09.392',
    level: 'WARN',
    message: '[RAG Guardrail] Retriever 유사도 임계치 미달 청크 감지 (score 0.38 < 0.72) → 생성 차단',
  },
  {
    id: 'trace-langgraph-fix',
    timeOffset: '01:11.840',
    level: 'RESOLVED',
    message: '[LangGraph Flow] retry_count < 3 상한 + Pydantic 출처 인용 스키마로 환각·무한루프 방지',
  },
  {
    id: 'trace-whisper-opt',
    timeOffset: '01:14.228',
    level: 'RESOLVED',
    message: '[Distil-Whisper] 청크 단위 추론 적용 — 속도 최대 6배 향상 · 모델 50% 경량화 (WER < 1%)',
  },
  {
    id: 'trace-ml-pipeline',
    timeOffset: '01:16.905',
    level: 'DEBUG',
    message: '[ML Pipeline] Scikit-learn Train/Test 전처리 격리 검증 완료 (Data Leakage 차단)',
  },
  {
    id: 'trace-deploy-ok',
    timeOffset: '01:19.512',
    level: 'INFO',
    message: '[Full-Stack Deploy] OpenNadeuli · 집밖은여행 · 밤의 서재 Vercel 프로덕션 정상 응답',
  },
];

function levelBadgeStyle(level: LogLevel): string {
  switch (level) {
    case 'INFO':
      return 'border-sky-500/40 bg-sky-500/15 text-sky-300';
    case 'DEBUG':
      return 'border-indigo-400/40 bg-indigo-500/15 text-indigo-300';
    case 'WARN':
      return 'border-amber-400/45 bg-amber-500/15 text-amber-300';
    case 'RESOLVED':
      return 'border-emerald-400/45 bg-emerald-500/15 text-emerald-300';
  }
}

export default function RuntimeStreamSection() {
  const [cursor, setCursor] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setPaused(true);
    }
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setCursor((prev) => (prev + 1) % FACTUAL_TRACE_ENTRIES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [paused]);

  const visibleEntries = Array.from({ length: 6 }, (_, offset) => {
    const index = (cursor + offset) % FACTUAL_TRACE_ENTRIES.length;
    return FACTUAL_TRACE_ENTRIES[index];
  });

  return (
    <section
      id="runtime-stream"
      className="py-12 lg:py-16 border-b border-zinc-200 dark:border-white/10 bg-zinc-50/70 dark:bg-[#0B0B0E]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Non-Duplicate Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#0891B2] dark:text-[#22D3EE]">
              Observability & AI Pipeline Trace
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              실제 프로젝트의 AI 추론 · 가드레일 실행 흐름
            </h2>
            <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400">
              집밖은여행 · 밤의 서재 · LangGraph · Distil-Whisper 등 구현한 서비스 내부에서 동작하는 핵심 관측 흐름입니다.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="#log-analyzer"
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold bg-zinc-950 text-white hover:bg-[#0891B2] dark:bg-[#22D3EE] dark:text-[#09090B] dark:hover:bg-[#06B6D4] transition-colors whitespace-nowrap shrink-0"
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>AI 실시간 로그 분석기 체험</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="#postmortem"
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg text-xs font-medium border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#141418] text-zinc-800 dark:text-zinc-200 hover:border-zinc-950 dark:hover:border-white/35 hover:bg-zinc-100/80 dark:hover:bg-white/[0.06] transition-colors whitespace-nowrap shrink-0"
            >
              <Search className="w-3.5 h-3.5 text-[#0891B2] dark:text-[#22D3EE]" />
              <span>근본 해결 사례 보기</span>
            </a>
          </div>
        </div>

        {/* Factual Engineering Trace Console */}
        <div className="rounded-2xl border border-zinc-200 dark:border-white/15 bg-[#0D0E12] text-zinc-100 shadow-xl overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-white/10 bg-[#12141B]">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-rose-500/85" />
                <span className="w-3 h-3 rounded-full bg-amber-400/85" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/85" />
              </div>
              <div className="flex items-center gap-2 text-xs font-mono-tabular text-zinc-300">
                <Terminal className="w-3.5 h-3.5 text-[#22D3EE]" />
                <span>backho-ai-pipeline-trace.log</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#22D3EE]/35 bg-[#22D3EE]/10 text-[11px] font-mono-tabular font-semibold text-[#22D3EE] whitespace-nowrap shrink-0">
                <span
                  className={`w-1.5 h-1.5 rounded-full bg-[#22D3EE] ${
                    paused ? '' : 'animate-pulse'
                  }`}
                />
                <span>{paused ? 'PAUSED' : 'TRACE STREAM'}</span>
              </span>

              <button
                type="button"
                onClick={() => setPaused((prev) => !prev)}
                aria-label={paused ? '로그 스트림 재생' : '로그 스트림 일시정지'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
              >
                {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div className="px-4 sm:px-6 py-4 space-y-2.5 font-mono-tabular text-xs leading-relaxed">
            {visibleEntries.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 py-1 border-b border-white/[0.04] last:border-b-0"
              >
                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="text-zinc-500 text-[11px] w-[72px]">{entry.timeOffset}</span>
                  <span
                    className={`inline-flex items-center justify-center min-w-[74px] px-2 py-0.5 rounded border text-[10px] font-semibold tracking-wide ${levelBadgeStyle(
                      entry.level
                    )}`}
                  >
                    {entry.level}
                  </span>
                </div>
                <p
                  className={
                    entry.level === 'RESOLVED'
                      ? 'text-emerald-300'
                      : entry.level === 'WARN'
                        ? 'text-amber-200'
                        : 'text-zinc-200'
                  }
                >
                  {entry.message}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
