export type ProjectCategory = 'ai' | 'fullstack' | 'data' | 'archive';

export interface ProjectGalleryItem {
  url: string;
  label: string;
  caption: string;
}

export interface ProjectMonetizationItem {
  title: string;
  badge: string;
  summary: string;
  points: string[];
}

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  categoryLabel: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  role: string;
  period: string;
  summary: string;
  architectureHighlights: string[];
  monetizationModel?: ProjectMonetizationItem[];
  logObservabilityUsed: string[];
  keyOutcome: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  videoUrl?: string;
  hashtags?: string[];
  coverImage: string;
  coverAlt: string;
  visualVariant?: 'moon-knight';
  gallery?: ProjectGalleryItem[];
  featured?: boolean;
}

export interface CoreTrait {
  index: string;
  hashTag: string;
  title: string;
  englishLabel: string;
  cardSummary: string;
  headline: string;
  description: string;
  proofMetric: string;
}

export interface EducationExperienceItem {
  id: string;
  type: '교육' | '경력';
  organization: string;
  title: string;
  period: string;
  status: string;
  description: string;
  skills: string[];
  linkUrl?: string;
}

export interface PostmortemCase {
  id: string;
  index: string;
  title: string;
  category: string;
  symptom: string;
  logClue: string;
  rootCause: string;
  solution: string;
  impact: string;
  metricsBefore: string;
  metricsAfter: string;
  techStack: string[];
  filename: string;
  beforeCode: string;
  afterCode: string;
}

export interface LogPreset {
  id: string;
  label: string;
  category: 'RAG & LLM' | 'LangGraph Flow' | 'Data & Inference';
  log: string;
  hiddenClue: string;
  rootCause: string;
  guardCode: string;
  uxStrategy: string;
  preventionMetric: string;
}

export type ArsenalCategory = 'all' | 'ai' | 'backend' | 'observability';

export interface ArsenalTool {
  id: string;
  category: Exclude<ArsenalCategory, 'all'>;
  categoryLabel: string;
  name: string;
  focus: string;
  summary: string;
  appliedIn: string[];
  capabilityNote: string;
  proficiency: number;
}

export const ROLE_TITLE_PRESETS = {
  fullstack: 'AI Full-Stack Engineer · End-to-End Product Builder',
  application: 'AI Application Engineer · LLM & RAG Systems',
} as const;

export type RoleTitleKey = keyof typeof ROLE_TITLE_PRESETS;

export const ACTIVE_ROLE_TITLE: RoleTitleKey = 'fullstack';

export const DEVELOPER_PROFILE = {
  brandWordmark: 'ㅊBackHo',
  name: '차백호',
  englishName: 'Cha BackHo',
  roleTitle: ROLE_TITLE_PRESETS[ACTIVE_ROLE_TITLE],
  location: 'Busan, South Korea',
  headlineLead: '안녕하세요. 차백호입니다.',
  headlineHighlight: '프론트엔드, 백엔드, 배포까지 서비스 전체 흐름을 책임지고 구현합니다.',
  bio: '단순한 구현에 그치지 않고 Python, LLM, RAG, LangGraph를 서비스 아키텍처에 유기적으로 결합합니다. 실험적인 AI 모델을 실제 사용자가 체감할 수 있는 안정적인 웹 프로덕트로 완성하고 배포까지 끝까지 책임집니다.',
  coreStackSummary: ['Python', 'LLM', 'RAG', 'LangGraph', 'PyTorch', 'React / TypeScript'],
  email: 'cosohotmas@gmail.com',
  githubUrl: 'https://github.com/cosohotmas',
  githubHandle: 'github.com/cosohotmas',
  keyMetrics: [
    {
      value: 'Gemini · RAG',
      label: 'AI 에이전트 · 지식 그래프',
      detail: 'RAG 공식 출처 검증 · LangGraph 상태 오케스트레이션',
    },
    {
      value: 'End-to-End',
      label: '기획 · 프론트 · 백엔드 · 배포',
      detail: 'React/TypeScript · FastAPI · Firestore · Vercel 운영',
    },
    {
      value: '15+',
      label: 'AI · 데이터 · 웹 프로젝트',
      detail: '집밖은여행 · 밤의 서재 · OpenNadeuli · CNN 등',
    },
    {
      value: '1위 달성',
      label: '사용자 중심 UI · SEO 최적화',
      detail: '데이터 기반 UX 개선으로 카테고리 10위 → 1위 달성',
    },
  ],
};

export const CORE_TRAITS: CoreTrait[] = [
  {
    index: '01',
    hashTag: '#실험정신',
    title: 'Experimental AI',
    englishLabel: '실생활 문제 실험',
    cardSummary: '아이디어를 가설에 두지 않고 Python · PyTorch · LLM으로 검증하는 실행력',
    headline: '실생활 문제를 Python · LLM · RAG로 풀어내는 실험가',
    description:
      '아이디어를 가설로만 남기지 않고 PyTorch, HuggingFace, Gemini API로 빠르게 프로토타이핑하여 실제 동작하는 AI 서비스로 검증합니다.',
    proofMetric: 'CNN 손글씨 분류 · 서울 자전거 수요 예측 · CLIP 패션 검색 · 밤의 서재 등 구현',
  },
  {
    index: '02',
    hashTag: '#에이전트_워크플로우',
    title: 'Agentic Flow',
    englishLabel: 'LangGraph & RAG',
    cardSummary: '지식 그래프·유사도 게이트·조건부 분기로 환각을 제어하는 에이전트 설계',
    headline: '단순 프롬프트를 넘어 상태 기반 에이전트 흐름 설계',
    description:
      '공식 약관·문서 임베딩 검색(RAG)과 지식 그래프, LangGraph 조건부 분기·재시도 상한을 결합해 환각을 줄이고 일관된 응답 품질을 유지합니다.',
    proofMetric: '집밖은여행 7대 수단 RAG & 4단계 지식 그래프 · LangGraph 무한루프 가드 구축',
  },
  {
    index: '03',
    hashTag: '#전체_흐름_책임',
    title: 'End-to-End',
    englishLabel: '프론트 · 백엔드 · 배포',
    cardSummary: 'UI부터 백엔드 API, 데이터베이스, 프로덕션 배포까지 잇는 완결성',
    headline: '프론트엔드부터 백엔드, 배포까지 끊김 없는 제품 완성도',
    description:
      'AI 모델만 따로 존재하는 것이 아니라 사용자가 실제로 만지는 React/TypeScript UI, Python/FastAPI 서버, Firestore 연동 및 Vercel·Streamlit 배포까지 한 흐름으로 엮어냅니다.',
    proofMetric: '집밖은여행 · 밤의 서재 · OpenNadeuli · AI-Titude 상용 웹 배포 운영',
  },
  {
    index: '04',
    hashTag: '#사용자_중심_UX',
    title: 'User-Centric UX',
    englishLabel: '사용자 경험 설계',
    cardSummary: '기술의 복잡함은 감추고 명쾌한 경험과 실질적 가치를 전달하는 목적의식',
    headline: '기술의 복잡함은 숨기고 사용자에게는 명쾌한 경험을 전달',
    description:
      '이커머스 UI 일관성 개선·SEO 최적화와 무장애(Barrier-Free) 동선 설계 경험을 바탕으로 사용자가 이탈하지 않고 직관적으로 가치를 얻는 인터페이스를 구현합니다.',
    proofMetric: '이커머스 UI·SEO 최적화 카테고리 10위 → 1위 달성 · 무장애 여행 플래너 구현',
  },
  {
    index: '05',
    hashTag: '#끈기와_데이터',
    title: 'Relentless Grit',
    englishLabel: '끈기와 병목 해결',
    cardSummary: '데이터 정제와 추론 지연의 원인을 시각화하며 끝까지 파고드는 집요함',
    headline: '통계·데이터 병목을 끝까지 파고들어 해결하는 집요함',
    description:
      '전처리 단계의 Data Leakage와 통계적 난관부터 Distil-Whisper 추론 속도, API 연동 문제까지 시각화하고 반복 검증하며 팀과 투명하게 소통합니다.',
    proofMetric: 'Distil-Whisper 추론 6배 향상(WER < 1%) · K-water 드론 시계열 관제 구축',
  },
];

export const EDUCATION_EXPERIENCE: EducationExperienceItem[] = [
  {
    id: 'ai-engineer-07',
    type: '교육',
    organization: '코리아IT아카데미 (이스트캠프)',
    title: 'AI 엔지니어 / AI 휴먼 심화 과정 (7기)',
    period: '2026.06 – 2026.11',
    status: '수료 / 심화',
    description:
      'Python 기초부터 Pandas/Seaborn 대용량 데이터 분석, PyTorch 딥러닝(CNN/시계열), LLM·RAG·LangGraph 기반 AI 서비스 개발까지 전 과정을 집중 수행했습니다.',
    skills: ['Python', 'LLM', 'RAG', 'LangGraph', 'PyTorch', 'Pandas'],
  },
  {
    id: 'kwater-drone',
    type: '경력',
    organization: '한국수자원공사 (K-water) 협력 프로젝트',
    title: '드론 기반 댐 시설물 촬영 및 시계열 관제 시스템 개발',
    period: '2021.09 – 2022.09',
    status: '프로젝트 수행',
    description:
      '국내 기술로 개발된 드론을 활용해 댐 시설물을 촬영하고, 카카오맵 API와 연동하여 시간 흐름에 따른 시설물 상태를 추적하는 시계열 관리 시스템을 구축했습니다.',
    skills: ['Drone Data', 'KakaoMap API', 'Time-Series', 'Web System'],
  },
  {
    id: 'ecommerce-seo-1st',
    type: '경력',
    organization: '자동차용품 브랜드 이커머스',
    title: '브랜드 쇼핑몰 UI 설계 및 SEO 최적화 (카테고리 1위 달성)',
    period: '2010.01 – 2011.02',
    status: '성과 달성',
    description:
      '11번가·옥션 등 오픈마켓 및 자사몰의 일관된 Form UI 설계와 검색엔진 최적화(C-Rank, 페이지랭크)를 적용해 1년 만에 카테고리 10위에서 1위로 도약시켰습니다.',
    skills: ['UI Design', 'SEO', 'Conversion Optimization', 'User Retention'],
  },
  {
    id: 'ai-preprocessing-note',
    type: '교육',
    organization: '데이터 전처리 및 통계 학습 회고',
    title: '통계적 데이터 정제와 AI 학습 품질 개선',
    period: '2026.07 – 2026.08',
    status: '핵심 역량화',
    description:
      '초기 회귀·표본 분포·유의성 검정 개념의 난관을 Matplotlib/Seaborn 분포 시각화와 반복 실험으로 극복하며 AI 모델 성능을 좌우하는 깨끗한 데이터셋 설계 원칙을 체득했습니다.',
    skills: ['Statistics', 'Matplotlib', 'Seaborn', 'Data Cleaning'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-cinemetric',
    category: 'ai',
    categoryLabel: '3D VR 스튜디오 · Hybrid RAG · 지식 그래프',
    title: 'CineMetric — 360° VR 스튜디오 · 지식 그래프 RAG 영화/OTT 큐레이터',
    shortTitle: 'CineMetric',
    subtitle:
      'KOBIS 일별 박스오피스 · Netflix 한국 공식 TOP 10 · TMDB · KMDb · NSMC 감성 데이터를 결합하고, 3D WebGL 360° VR 스튜디오와 Hybrid RAG + Google Search Grounding으로 검증된 작품을 탐색·비교·기록하는 풀스택 미디어 인텔리전스 플랫폼',
    role: 'AI 아키텍처 · 3D VR 스튜디오 · 풀스택 개발 · 배포',
    period: '2026 대표 프로젝트',
    summary:
      'PC 7면 N각형 LED 볼륨 기반의 360° 버추얼 스튜디오(`PanoramaStudio3D`), 매거진 스크롤 뷰, 모바일 3D 홀로그램 VR(`MobileShell`)까지 멀티 플랫폼 3D UI로 영화·OTT 데이터를 탐색하는 풀스택 AI 서비스입니다.\n\nWebGL 2.5D 크로마키 분리·시선 추적·립싱크가 적용된 AI 큐레이터 ‘세린’이 Gemini TTS 음성으로 1:1 취향 문답과 작품 리뷰 검색을 진행하며, 한국어 바이그램 역색인 + Gemini 임베딩 기반 Hybrid RAG와 지식 그래프 실시간 연결 지도로 근거 출처(KOBIS·TMDB·KMDb·Google Search)와 OTT·극장 예매 전환 경로까지 투명하게 제공합니다. 실시간 외부 실데이터와 내부 파생·추정 지표를 UI에 명확히 분리 표기하며, Firebase Auth/Firestore로 개인 시청 기록장·별점·페르소나를 영구 저장합니다.',
    architectureHighlights: [
      '3D 멀티 플랫폼 VR 스튜디오: Three.js 기반 PC 7면 360° VR 스튜디오(풀스크린·스튜디오 뷰·파노라마), 매거진 스크롤, 모바일 3D 홀로그램 포스터 VR 구현',
      'AI 큐레이터 ‘세린’ & Hybrid RAG: WebGL 2.5D 크로마키·시선 추적·립싱크 아바타 + Gemini TTS + 한국어 바이그램 역색인·임베딩 하이브리드 검색 및 지식 그래프 연결 지도',
      '실시간 데이터 동기화 & 시각화: KOBIS 일별 박스오피스, Netflix Tudum 한국 공식 TOP 10, TMDB KR watch/providers, 화제성 vs 실관람 재미 회귀 잔차(+Δ) 산점도 및 6축 레이더',
      '하이브리드 서버리스 & 보안: 단일 Express 백엔드(`server.ts`)가 로컬 Vite 미들웨어와 Vercel Serverless(`api/index.mjs`)에서 동일 동작하며 Firestore 보안 규칙(`firestore.rules`)으로 소유권·스키마 검증',
    ],
    monetizationModel: [
      {
        title: '1. 주변 영화관 찾기 + 상권/특별관 제휴',
        badge: 'KOBIS · 극장 노드 확장',
        summary:
          '이미 연동된 KOBIS 일별 박스오피스(현재 상영작)와 지식 그래프의 ‘전국 극장 상영 · 예매’ 노드에 가장 자연스럽게 결합되는 위치 기반 수익 모델입니다.',
        points: [
          '내 위치 기반 주변 영화관(CGV·롯데시네마·메가박스·독립예술관) 지도/거리 안내 및 예매 페이지 딥링크 연결',
          '특별관·영화제 스폰서십: IMAX·4DX·돌비시네마 상영작 및 독립영화관/영화제 기획전 상단 노출 광고',
          '극장 주변 로컬 제휴: 영화관 3사 자체 제휴의 제약을 넘어 주변 주차장·카페·맛집 예약/쿠폰 제휴로 실질 수익화',
          '동행자 매칭 + 극장 추천: “오늘 둘이 볼 영화 + 중간 지점 영화관 찾기” 기능으로 바이럴 유입 확보',
        ],
      },
      {
        title: '2. 원작 도서 · 굿즈 · OTT 어필리에이트',
        badge: '즉시 적용 가능 (CPS/CPA)',
        summary:
          'AdSense 승인 전에도 즉시 수익화를 시작할 수 있으며 기존 영화 탐색·상세 UI 흐름을 해치지 않는 콘텐츠 커머스 제휴 모델입니다.',
        points: [
          '원작 도서 / 블루레이 / 공식 굿즈 링크: 작품 상세 모달 내 원작 소설 보기·포토북/굿즈 버튼에 쿠팡 파트너스 · 알라딘 TTB · 교보문고 제휴 링크(CPS) 연결',
          'OTT 이용권·통신사 결합 제휴: 이미 연동된 TMDB KR watch/providers(티빙·웨이브·쿠팡플레이·디즈니+) 버튼과 제휴 캠페인(CPA) 연결',
        ],
      },
    ],
    logObservabilityUsed: [
      'Hybrid RAG Evidence Path & Corpus Stats (/api/rag/stats)',
      'Live vs Estimated Data Separation Policy',
      'Vercel Serverless Health & KOBIS/TMDB Sync',
    ],
    keyOutcome:
      'Three.js 360° VR 스튜디오 + AI 큐레이터 ‘세린’ + Hybrid RAG 지식 그래프 + 실시간 박스오피스/OTT 인텔리전스 풀스택 구축 및 Vercel 라이브 배포',
    techStack: [
      'React 19',
      'TypeScript',
      'Three.js',
      'Express',
      'Gemini API',
      'Hybrid RAG',
      'Firebase',
      'Vercel',
    ],
    githubUrl: 'https://github.com/cosohotmas/cine-metric',
    demoUrl: 'https://cine-metric-ruby.vercel.app/',
    coverImage: '/assets/aistudio/image_fbd018a5.png',
    coverAlt: 'CineMetric 360° VR 스튜디오 메인 히어로 화면 — 오늘의 명장면 한마디와 KOBIS 실시간 연동',
    gallery: [
      {
        url: '/assets/aistudio/image_fbd018a5.png',
        label: '01. 360° VR 스튜디오 · 히어로',
        caption:
          'PC 360° 버추얼 LED 스튜디오 메인 화면입니다. KOBIS 실시간 동기화 배지, 오늘의 명장면 한마디, AI 추천 · 지식 그래프 RAG · 박스오피스 차트 바로가기를 제공합니다.',
      },
      {
        url: '/assets/aistudio/image_fb3fa373.png',
        label: '02. AI 큐레이터 ‘세린’ 1:1 문답',
        caption:
          'WebGL 2.5D 크로마키 분리·시선 추적·립싱크 아바타 ‘세린’과 Gemini TTS 음성으로 취향 조건별 추천 및 작품 리뷰 문답을 진행하는 화면입니다.',
      },
      {
        url: '/assets/aistudio/image_67ef27ab.png',
        label: '03. 지식 그래프 RAG 연결 지도',
        caption:
          '1. 취향·탐색 의도 → 2. KOBIS·TMDB·KMDb·Google Search 출처 원문 → 3. 검증 작품·근거 노드 → 4. OTT·전국 극장 상영·예매 전환 경로를 실시간 시각화합니다.',
      },
      {
        url: '/assets/aistudio/image_021978c0.png',
        label: '04. 시청률·화제성 vs 실관람 재미 분포',
        caption:
          '대중적 화제성 지수(X) 대비 실관람 재미 지수(Y)를 회귀 잔차(+Δ)와 등고선으로 분석해 기대 초과 수작과 고화제·고만족 명작을 한눈에 탐색하는 산점도 화면입니다.',
      },
    ],
    featured: true,
  },
  {
    id: 'project-jibak-travel',
    category: 'ai',
    categoryLabel: 'AI 에이전트 · Gemini RAG · 지식 그래프',
    title: '집밖은여행 (Jibak-eun Travel) — 지식 그래프 · RAG 기반 AI 트래블 컨시어지',
    shortTitle: '집밖은여행 (Jibak-eun Travel)',
    subtitle:
      'Gemini LLM과 4단계 지식 그래프·공식 운송약관 RAG를 결합해 7대 이동 수단별 수하물 규정을 검증하고, 3분할 체크리스트와 통합 운영 콘솔까지 구현한 풀스택 AI 서비스',
    role: 'AI 아키텍처 · 풀스택 개발 · 배포',
    period: '2026 대표 프로젝트',
    summary:
      '항공·철도(KTX/SRT)·버스·도보 등 복합 이동 수단마다 다른 휴대 수하물 규정을 Gemini 기반 RAG와 지식 그래프로 교차 계산합니다. 사용자는 대화형 AI 컨시어지를 통해 규격 초과 여부를 즉시 판별받고 3분할 체크리스트 영수증(챙길짐·살물건·현지조달)과 커머스 장바구니로 연결하며, 관리자 콘솔(#admin-console)에서는 Firestore 주문·물류·5대 로그와 Gemini AI 운영 비서를 실시간으로 운용할 수 있습니다.',
    architectureHighlights: [
      '7대 이동 수단(도보·자가용·지하철·버스·철도·배·항공) 교집합 최소규정 자동 계산 및 국토교통부·코레일·법제처 등 공식 약관 RAG 출처 검증',
      '4단계 지식 그래프(이동 수단 → API 출처/공식 원문 → 배너·상품·옵션 18종 → 현지 구매·체험 전환) 실시간 연결 지도 및 규정적합/규격초과 자동 태깅',
      'Gemini AI 운영 비서 탑재 통합 운영 대시보드(#admin-console) 구축: Firestore 실시간 주문·물류, 클릭/전환 퍼널, 5대 로그 추적 연동',
    ],
    logObservabilityUsed: [
      '5대 통합 로그 추적',
      'RAG 공식 출처 검증 스코어',
      'Firestore 실시간 주문·클릭·전환 퍼널',
    ],
    keyOutcome:
      'Gemini LLM · RAG · 지식 그래프 · Firestore 주문/운영 대시보드를 단일 프로덕트로 완성 및 Vercel 라이브 배포',
    techStack: [
      'Gemini API',
      'RAG',
      'Knowledge Graph',
      'Firestore',
      'React',
      'TypeScript',
      'Vercel',
    ],
    githubUrl: 'https://github.com/cosohotmas/jibak-eun-travel',
    demoUrl: 'https://jibak-eun-travel.vercel.app/',
    coverImage: '/assets/aistudio/image_3afa877e.png',
    coverAlt: '집밖은여행 AI 챗봇 상담 및 3분할 체크리스트 영수증 화면',
    gallery: [
      {
        url: '/assets/aistudio/image_3afa877e.png',
        label: '01. AI 컨시어지 · 체크리스트',
        caption:
          '선택된 이동 수단(도보 6kg·105cm 등)의 교집합 최소규정을 RAG로 요약하고, 규격 초과 경고를 계산해 3분할 체크리스트 영수증(챙길짐·살물건·현지조달)과 실시간 추천 상품으로 연결합니다.',
      },
      {
        url: '/assets/aistudio/image_ad861e08.png',
        label: '02. 4단계 지식 그래프 지도',
        caption:
          '7대 이동 수단 최소규정 → 국토교통부·코레일·법제처 등 공식 출처 원문 → 18개 상품·규격 옵션 노드 → 현지 대체 구매 전환까지 4단계 관계망을 실시간 시각화합니다.',
      },
      {
        url: '/assets/aistudio/image_7f02365b.png',
        label: '03. 통합 운영 콘솔 · Gemini AI 비서',
        caption:
          'Firestore 실제 주문·물류, 클릭·전환 퍼널, 5대 로그와 지식 그래프를 실시간 연동하고, Gemini AI 운영 비서가 재고·전환율·로그 기반 운영 액션을 제안합니다.',
      },
    ],
    featured: true,
  },
  {
    id: 'project-aether-agent',
    category: 'ai',
    categoryLabel: '자율 AI 에이전트 · Search Grounding · FastAPI',
    title: 'AETHER AI Agent — ReAct 자율 에이전트 · Google Search 가격 비교 & 일일 브리핑',
    shortTitle: 'AETHER AI Agent',
    subtitle:
      '라이트 테마 기본 UI 및 다크모드 전환이 적용된 5단계 ReAct 자율 루프 시뮬레이터, Google Search 그라운딩 실시간 상품 가격 비교 챗봇(ShoppingPriceBot), Python FastAPI + Vercel Cron 기반 일일 실기 브리핑 풀스택 AI 에이전트 플랫폼.',
    role: 'AI 에이전트 설계 · UI/UX 라이트 테마 개편 · FastAPI 백엔드',
    period: '2026 프로젝트',
    summary:
      '단순 일회성 질의응답을 넘어 목표 수립부터 도구 실행, 자가 검증(Self-Reflection)으로 이어지는 ReAct 자율 에이전트와 실전 자동화 도구를 결합한 웹 애플리케이션입니다.\n\n가독성과 정보 탐색 효율을 높이기 위해 라이트 테마 기본 디자인(`slate-50`·`white` 글래스 헤더)과 `localStorage` 기반 라이트/다크 모드 전환(`@custom-variant dark`)으로 UI를 전면 개편했습니다. 3가지 ReAct 프리셋 시뮬레이터와 함께 Google Search 그라운딩 기반 피클 스타일 상품 가격 비교 챗봇(ShoppingPriceBot), Python FastAPI + Vercel Cron(매일 08:00 KST) 컴활 1급 일일 브리핑·AI 채점 파이프라인을 통합 제공합니다.',
    architectureHighlights: [
      '라이트 테마 기본 디자인 및 실시간 라이트/다크 모드 전환(Tailwind v4 @custom-variant dark + localStorage) 적용, 5개 핵심 섹션 스티키 내비게이션으로 UI/UX 전면 개편',
      'Google Search 그라운딩 기반 실시간 상품 가격 비교(POST /api/shopping/compare): 주요 쇼핑몰 최저가·배송비·카드 혜택을 비교하고 예산/우선 기준 필터·후속 대화·groundingChunks 출처 URL 검증 제공',
      'Python 3.11 + FastAPI 모듈형 Serverless(backend/routers, Pydantic v2) 구축: Gemini 429 레이트 리밋 자동 재시도·모델 폴백(gemini-4-hydrogen → gemini-3.5-flash-lite), 컴활 1급 생성·AI 채점 및 매일 08:00 KST Vercel Cron 자동 발송',
    ],
    logObservabilityUsed: [
      'Google Search Grounding & URL Sanitizer',
      'Gemini 429 Retry & Model Fallback',
      'ReAct Cognitive Phase Logger',
    ],
    keyOutcome:
      '라이트/다크 듀얼 테마 UI 개편 + ReAct 시뮬레이터 + Google Search 쇼핑 가격 비교 + FastAPI·Vercel Cron 일일 브리핑 배포',
    techStack: [
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Python FastAPI',
      'Gemini API',
      'Google Search Grounding',
      'Vercel Cron',
    ],
    githubUrl: 'https://github.com/cosohotmas/AETHER-AI-AGENT',
    demoUrl: 'https://aether-ai-agent-eta.vercel.app/',
    coverImage: '/assets/aistudio/aether_light_hero.jpg',
    coverAlt: 'AETHER 자율 AI 에이전트 라이트 테마 메인 히어로 및 다크모드 전환 화면',
    gallery: [
      {
        url: '/assets/aistudio/aether_light_hero.jpg',
        label: '01. 라이트 테마 히어로 · 런타임 모니터',
        caption:
          '라이트 테마(`slate-50`) 기본 디자인과 상단 다크모드 전환 토글, 5개 섹션 내비게이션, ReAct Engine 런타임 모니터를 배치한 메인 화면입니다.',
      },
      {
        url: '/assets/aistudio/aether_light_shopping.jpg',
        label: '02. 피클 스타일 상품 가격 비교 챗봇',
        caption:
          '희망 예산 상한·우선 비교 기준(무료/빠른배송·공식인증·카드혜택) 필터와 Google Search 그라운딩을 결합한 실시간 쇼핑 가격 비교 어시스턴트 UI입니다.',
      },
      {
        url: '/assets/aistudio/aether_light_simulator.jpg',
        label: '03. ReAct 루프 시뮬레이터 (라이트 UI)',
        caption:
          '시나리오 프리셋·커스텀 목표 기반 5단계 ReAct 인지 상태 추적과 실시간 런타임 로거 스트림을 제공하는 라이트 테마 시뮬레이터 화면입니다.',
      },
    ],
    featured: true,
  },
  {
    id: 'project-bam-seojae',
    category: 'ai',
    categoryLabel: '생성형 AI · 실시간 TTS 스트리밍',
    title: '밤의 서재 (Bam-Seojae) — AI 수면 동화 생성 & 실시간 낭독 서비스',
    shortTitle: '밤의 서재 (Bam-Seojae)',
    subtitle:
      '오늘의 감정·무대·소재·낭독 시간을 바탕으로 짧은 수면 동화를 짓고, Web Audio API 기반 24kHz PCM 스트리밍과 Qwen TTS 캐시 파이프라인으로 들려주는 AI 스토리텔링 서비스',
    role: 'AI 오디오 파이프라인 · 풀스택 개발 · 배포',
    period: '2026 프로젝트',
    summary:
      '하루를 조용히 정리하는 사용자를 위해 감정·무대 배경·이야기 소재·목소리·낭독 시간(2분/5분/10분)을 조합해 맞춤형 동화를 생성합니다. Python 백엔드와 React 프론트엔드를 결합해 24kHz PCM 오디오 청크 실시간 스트리밍 재생, TTS 캐시 조회(`/api/story/tts/cache-status`), 서비스 예산·요청 한도 가드레일까지 서비스 전 구간을 구현하고 Vercel에 배포했습니다.',
    architectureHighlights: [
      'Web Audio API(24kHz Int16 PCM 청크 버퍼링)와 스트림 리더를 결합한 끊김 없는 실시간 AI 낭독 플레이어 및 `AbortController` 타임아웃/중단 제어 구현',
      'Qwen TTS 엔진 연동 및 `cacheOnly` 사전 검증(`/api/story/tts/cache-status`)으로 중복 음성 생성 비용 절감',
      '브라우저·일일 예산·음성 한도 기반 서비스 가용성 가드레일(`/api/service-availability`)과 `prefers-reduced-motion` 접근성 지원',
    ],
    logObservabilityUsed: [
      'Live Preview Diagnostics (/api/live-preview/diagnostics)',
      'PCM Buffer & Playback Telemetry',
      'Daily Budget & TTS Quota Guard',
    ],
    keyOutcome:
      'AI 텍스트 생성 · 실시간 PCM 오디오 스트리밍 · TTS 캐싱 및 예산 가드레일까지 풀스택 통합 배포 완료',
    techStack: ['Python', 'React', 'TypeScript', 'Web Audio API', 'Qwen TTS', 'PCM Streaming', 'Vercel'],
    githubUrl: 'https://github.com/cosohotmas/bam-seojae',
    demoUrl: 'https://bam-seojae.vercel.app/',
    coverImage: '/assets/aistudio/image_9ee1e7ea.png',
    coverAlt: '밤의 서재 실제 서비스 화면 — 하루를 조용히 접는 수면 동화 생성 서비스',
    featured: true,
  },
  {
    id: 'project-cyberpunk-intro',
    category: 'ai',
    categoryLabel: 'AI 숏무비 · Google Flow · 사운드 믹스',
    title: '사이버 펑크 뮤비 인트로 — 원테이크 AI 액션 숏무비',
    shortTitle: '사이버 펑크 뮤비 인트로',
    subtitle:
      '평온한 서울의 마천루와 모노레일 선로 위 드론 시선에서 빌딩 숲을 원테이크로 파고들어 공중 스카이브릿지 격전과 차원 포탈 탈출·빗속 네온 거리 착지까지 완결되는 76초 컬러 그레이딩·사운드 믹스 풀 컷.',
    role: 'AI 영상 연출 · 컬러 그레이딩 · 사운드 디자인',
    period: '2026 AI 숏무비 (76s)',
    summary:
      '평온한 서울의 마천루와 모노레일 선로 위를 비추는 드론의 시선.\n빌딩 숲 사이를 원테이크로 파고든 끝에 마주한 공중 스카이브릿지, 그곳에서 드론 부대·라이벌 검객 요원·중무장 메카닉·홀로그램 배리어 분대와의 격전을 거쳐 시안 차원 포탈로 뛰어든 뒤 빗속 네온 거리로 착지하기까지의 서사가 펼쳐집니다.\n\n35mm 필름 질감의 컬러 그레이딩과 신스·SFX 사운드 믹스로 완성한 76초 사이버펑크 액션 숏무비 최종본입니다.',
    architectureHighlights: [
      '서울 마천루·모노레일 상공 드론 시선에서 스카이브릿지 근접 교전, 차원 포탈 도약 및 빗속 야간 네온 거리 착지까지 11단계 원테이크·연속 시퀀스 완결',
      'Google Flow · PixVerse 시퀀스 조합에 35mm 필름 컬러 그레이딩과 신스 BGM · 타격음 · 포탈 사운드 디자인 통합 마스터링',
      '9:16 세로형 숏츠 포맷 최적화 및 컷 간 일관된 캐릭터·바이저·전투 스파크 VFX 연출',
    ],
    logObservabilityUsed: [
      '76s Full Cut (1→11 Continuity)',
      'Color Grading & Sound Mixing Master',
      '35mm Film Look · 9:16 Shorts',
    ],
    keyOutcome:
      '컬러 그레이딩과 사운드 믹싱까지 마스터링한 76초 원테이크 사이버펑크 액션 AI 숏무비 최종본 제작',
    techStack: ['Google Flow', 'PixVerse', 'Color Grading', 'Sound Mixing', '35mm Film Look', '9:16 Shorts'],
    hashtags: [
      '#사이버펑크',
      '#AI숏무비',
      '#원테이크',
      '#드론샷',
      '#AI영상제작',
      '#숏츠',
      '#사이버펑크액션',
      '#35mm필름',
      '#GoogleFlow',
      '#AI영화',
    ],
    videoUrl: '/assets/aistudio/cyberpunk_intro_1_to_11_graded_sound_6a605de9.mp4',
    coverImage: '/assets/aistudio/cyberpunk_intro_1_to_11_graded_sound_6a605de9.mp4',
    coverAlt: '사이버 펑크 뮤비 인트로 원테이크 AI 숏무비 76초 컬러 그레이딩 사운드 최종본',
    featured: true,
  },
  {
    id: 'project-opennadeuli',
    category: 'fullstack',
    categoryLabel: '풀스택 · 공공데이터',
    title: 'OpenNadeuli — 무장애(Barrier-Free) 여행 일정 플래너',
    shortTitle: 'OpenNadeuli',
    subtitle:
      '공공데이터와 규칙 기반 추천 로직을 결합해 교통약자와 모든 여행자를 위한 무장애 여행 일정을 설계하는 웹 서비스',
    role: '풀스택 개발 · 기획 · 배포',
    period: '2026 프로젝트',
    summary:
      '이동 편의성과 접근성 정보를 일일이 찾기 어려웠던 문제를 해결하기 위해 공공데이터 API를 연동하고, 동선·편의시설 기준에 맞춘 여행 일정 추천 및 플래너를 구현하여 Vercel로 배포했습니다.',
    architectureHighlights: [
      '공공데이터 기반 무장애 관광지·편의시설 데이터 정제 및 필터링 파이프라인 구축',
      '여행자 조건에 따른 규칙 기반 일정 추천 로직과 직관적인 일정표 UI 설계',
      '프론트엔드부터 API 데이터 연동, Vercel 프로덕션 배포까지 단독 엔드투엔드 구현',
    ],
    logObservabilityUsed: ['Vercel Deployment Logs', 'API Response Validation'],
    keyOutcome: '무장애 관광 공공데이터를 실사용 가능한 웹 일정 플래너로 구현 및 Vercel 라이브 배포',
    techStack: ['TypeScript', 'HTML/CSS', 'Public Data API', 'Rule-Based Engine', 'Vercel'],
    githubUrl: 'https://github.com/cosohotmas/OpenNadeuli',
    demoUrl: 'https://opennadeuli.vercel.app',
    coverImage: '/assets/aistudio/image_4aaf07c5.png',
    coverAlt: '오픈나들이 휠체어·보행 약자를 위한 무장애 관광 AI 에이전트 실제 화면',
    featured: true,
  },
  {
    id: 'project-aititude',
    category: 'ai',
    categoryLabel: 'AI 실무 워크숍 · 프롬프트 엔지니어링',
    title: 'AI 민원 실무 워크숍 (AI-Titude) — 10단계 공공기관 민원 프롬프트 실습 플랫폼',
    shortTitle: 'AI 민원 실무 워크숍 (AI-Titude)',
    subtitle:
      '신입 주무관 10단계 가이드부터 프롬프트 7원칙 퀴즈·실시간 프롬프트 조립 보드, 개인정보 비식별화·환각 통제 평가, 맞춤형 민원 프롬프트 생성기까지 구현한 인터랙티브 현업 실습 웹앱',
    role: '커리큘럼 설계 · 프론트엔드 개발 · 배포',
    period: '2026 업데이트',
    summary:
      '공공기관 실무자 및 직무 교육 수강생이 생성형 AI로 실제 민원 답변을 안전하고 설득력 있게 작성할 수 있도록 10단계 인터랙티브 실습 웹앱으로 전면 개편했습니다.\n\n신입 주무관(김주무관)과 미니 AI 도우미의 10단계 인포그래픽 가이드로 시작해 3종 민원 사례(불법 주정차·청년 월세·공원 보수)를 선택하고, 2~8단계 프롬프트 7원칙 퀴즈를 풀면 우측 실시간 프롬프트 조립 보드가 완성됩니다. 9단계 종합 실전 평가와 10단계 맞춤형 프롬프트 생성기·셀프 점검표까지 제공하며 Vercel에 배포했습니다.',
    architectureHighlights: [
      '인트로 10단계 가이드(김주무관·미니 AI 도우미 일러스트) → 1단계 3대 민원 사례 선택 → 2~8단계 퀴즈 연동 실시간 프롬프트 조립 보드 구현',
      '프롬프트 7원칙(역할·맥락 분리·개인정보 비식별화·4단 답변 구조·분량 제어·환각 통제·반복 개선) 및 9단계 결함 진단 종합 평가 구성',
      '10단계 맞춤형 프롬프트 생성기(기관명·부서명·어조 선택), 3종 완성 예제 원클릭 복사, 최종 검수 체크리스트 및 Vercel 배포',
    ],
    logObservabilityUsed: [
      '10-Step Interactive State Flow',
      'Real-Time Prompt Block Assembly',
      'PII Masking & Hallucination Guard Quiz',
    ],
    keyOutcome:
      '공공기관 민원 응대 프롬프트 7원칙 학습 · 실시간 조립 · 맞춤 생성기까지 10단계 워크숍 웹앱 개편 및 Vercel 라이브 운영',
    techStack: ['React 19', 'TypeScript', 'Vite 8', 'Tailwind CSS v4', 'Motion', 'Vercel'],
    githubUrl: 'https://github.com/cosohotmas/ai_titude',
    demoUrl: 'https://aititude.vercel.app/',
    coverImage: '/assets/aistudio/image_1e26ff18.png',
    coverAlt: 'AI 민원 실무 워크숍 (AI-Titude) 신입 주무관 10단계 가이드 실제 화면',
    featured: true,
  },
  {
    id: 'project-movie-quotes-audio',
    category: 'ai',
    categoryLabel: 'AI TTS · NLP · 미디어 생성',
    title: '영화 명대사 오디오/영상 생성기 — 다국어 TTS · 자막 MP4 자동 제작 플랫폼',
    shortTitle: '영화 명대사 오디오/영상 생성기',
    subtitle:
      '영화 리뷰에서 kiwipiepy 형태소·감정 키워드 분석으로 명대사를 추출하거나 TMDB 포스터 기반 30대 명대사 라이브러리에서 선택해 edge-tts 다국어 음성·deep-translator 영어 자막·MoviePy MP4 영상까지 즉시 합성하는 Streamlit 웹앱',
    role: 'NLP 파이프라인 · TTS/MP4 미디어 생성 · Streamlit 배포',
    period: '2026 프로젝트',
    summary:
      '기존 로컬 LLM + 무거운 TTS 구조의 모델 로딩 지연(수 분)과 메모리 병목(6~13GB)을 해결하기 위해 kiwipiepy 형태소·감정 키워드 기반 추출과 클라우드 edge-tts 조합으로 전환해 1~3초 내 음성을 생성하고 메모리 사용량을 200MB 이하로 경량화한 서비스입니다.\n\n해외·한국 영화 30선 TMDB 포스터 명대사 쇼핑몰과 리뷰 입력 기반 명대사 추출 탭을 제공하며, 4개국 언어(한·영·일·중) 자동 감지 및 남녀 10종 보이스, 3종 배경 스타일·사용자 배경 업로드, 영어 자막 오버레이가 포함된 MP4 영상 합성을 Streamlit에서 바로 실행·다운로드할 수 있습니다.',
    architectureHighlights: [
      '로컬 LLM(phi-2) 추론 병목을 kiwipiepy 형태소 분석 + 감정 키워드 스코어링 + edge-tts로 교체해 로딩 0초·음성 생성 1~3초·메모리 200MB 이하 경량화 달성',
      'TMDB API 24시간 캐싱(`@st.cache_data`) 기반 30종 영화 포스터 카드 라이브러리 및 리뷰 텍스트 다국어(ko/en/ja/zh) 자동 감지·목소리 자동 매칭 구현',
      'Pillow 자막 카드 렌더링 + deep-translator 영어 번역 + MoviePy(`ImageClip` + `AudioFileClip`) MP4 영상 합성 및 브라우저 즉시 재생·다운로드 제공',
    ],
    logObservabilityUsed: [
      'TMDB Poster Cache (24h TTL)',
      'Kiwi Resource Singleton (@st.cache_resource)',
      'Edge-TTS Latency & Audio/MP4 Pipeline',
    ],
    keyOutcome:
      '무거운 로컬 모델 대비 200MB 이하 초경량 아키텍처로 1~3초 다국어 음성·자막 MP4 생성 웹앱 구축 및 Streamlit Cloud 배포',
    techStack: [
      'Python',
      'Streamlit',
      'edge-tts',
      'kiwipiepy',
      'MoviePy',
      'deep-translator',
      'TMDB API',
    ],
    githubUrl: 'https://github.com/cosohotmas/movie-quotes-audio',
    demoUrl: 'https://movie-quotes-audio.streamlit.app/',
    coverImage: '/assets/aistudio/movie_quotes_audio_live.jpg',
    coverAlt: '영화 명대사 오디오/영상 생성기 Streamlit 라이브 화면',
    gallery: [
      {
        url: '/assets/aistudio/movie_quotes_audio_live.jpg',
        label: '01. 명대사 쇼핑몰 · 목소리/영상 설정',
        caption:
          'TMDB 포스터와 함께 총 30개의 해외·한국 영화 명대사를 카테고리·검색으로 탐색하고, 10종 다국어 목소리·배경 스타일·MP4/영어 자막 옵션을 설정하는 화면입니다.',
      },
      {
        url: '/assets/aistudio/movie_quotes_audio_tab2.jpg',
        label: '02. 리뷰 입력 → 명대사 추출 · MP4 생성',
        caption:
          '한/영/일/중 영화 리뷰를 입력하면 kiwipiepy 형태소·감정 키워드 분석으로 핵심 명대사를 추출해 edge-tts 오디오 및 MoviePy MP4 영상을 생성합니다.',
      },
    ],
    featured: true,
  },
  {
    id: 'project-moon-knight',
    category: 'archive',
    categoryLabel: '아카이브 게임 · HTML5 Canvas',
    title: '달빛 기사: 별빛 창 — 별빛 언덕 아케이드 액션 게임',
    shortTitle: '달빛 기사: 별빛 창',
    subtitle:
      '별빛 언덕으로 출발해 기울기·버튼 가속과 점프·창 투척으로 민트색 별빛 물약을 챙기며 스테이지 3 별빛 문 엔딩까지 돌파하는 아카이브 게임.',
    role: '게임 로직 · Web Audio 사운드 · Firebase 배포',
    period: 'Archive Game',
    summary:
      '별빛 언덕으로 출발\n자동으로 전진합니다. 기울기(앞=가속·뒤=정지) 또는 하단 ⚡가속·⏹멈춤 버튼으로 속도를 조절하세요.\n⬆점프·🗡️창 버튼으로 조작하고, 민트색 별빛 물약을 먹으면 ♥ 1개 회복됩니다.\n별빛 문에 도착하면 스테이지 클리어! 스테이지 3을 끝내면 엔딩이에요.',
    architectureHighlights: [
      'HTML5 2D Canvas 기반 자동 전진 러너 엔진, 구역 5단계 × 스테이지 3(별빛 문 포탈) 및 최종 엔딩 루프 구현',
      'DeviceOrientationEvent 기울기 센서 자동 기준점 보정(±3° 데드존·스파이크 필터)과 하단 ⚡가속·⏹멈춤·⬆점프·🗡️창 버튼 동시 지원',
      'Web Audio API 오실레이터 합성 BGM 및 점프·투척·회복(민트 물약 #7cf5c0)·스테이지 클리어 팡파르 SFX 자체 제작',
    ],
    logObservabilityUsed: [
      '60fps Canvas Loop & DPR Scaling',
      'Tilt Calibration & Spike Filter',
      'Web Audio API Synth BGM / SFX',
    ],
    keyOutcome:
      '별도 엔진 없이 바닐라 Canvas + Web Audio + 기울기 조작으로 스테이지 3 엔딩 아케이드 웹 게임 구현 및 Firebase 호스팅 배포',
    techStack: ['HTML5 Canvas', 'JavaScript', 'Web Audio API', 'DeviceOrientation', 'Firebase Hosting'],
    demoUrl: 'https://project-game-moon-night-p2.web.app/',
    coverImage: '',
    coverAlt: '달빛 기사: 별빛 창 별빛 언덕 게임 화면',
    visualVariant: 'moon-knight',
    featured: true,
  },
  {
    id: 'project-dl-portfolio',
    category: 'ai',
    categoryLabel: '딥러닝 · PyTorch',
    title: 'Deep Learning Portfolio — MNIST CNN & 서울 자전거 수요 예측기',
    shortTitle: 'Deep Learning Portfolio',
    subtitle:
      'PyTorch 기반 CNN 이미지 분류와 날씨·시간 변수 기반 서울 공공자전거 대여량 회귀 예측 모델을 통합한 Streamlit 딥러닝 서비스',
    role: 'AI 모델링 · 데이터 전처리 · 배포',
    period: '2026.07',
    summary:
      '이론으로 배운 분류(Classification)와 회귀(Regression) 모델을 실제 웹 인터페이스에서 바로 테스트할 수 있도록 PyTorch 모델 학습, 하이퍼파라미터 튜닝, Streamlit 실시간 추론 UI까지 완성했습니다.',
    architectureHighlights: [
      'MNIST 손글씨 인식용 CNN 아키텍처 설계 및 PyTorch 학습·추론 파이프라인 구축',
      '서울시 시간대·기온·습도·강수량 피처 엔지니어링 기반 자전거 수요 예측 회귀 모델 구현',
      'Streamlit을 활용한 인터랙티브 추론 대시보드 및 3종 라이브 앱 분리·통합 배포',
    ],
    logObservabilityUsed: ['PyTorch Epoch Loss/Accuracy Metrics', 'Streamlit Cloud Logs'],
    keyOutcome: '분류(CNN) + 회귀(수요 예측) 모델 학습 및 Streamlit Cloud 3개 서비스 라이브 배포',
    techStack: ['Python', 'PyTorch', 'CNN', 'Scikit-learn', 'Streamlit', 'Pandas'],
    githubUrl: 'https://github.com/cosohotmas/deep-learning-portpolio',
    demoUrl: 'https://deep-learning-portpolio.streamlit.app/',
    coverImage: '/src/assets/images/project_industrial_mes_visual_1795666503660.jpg',
    coverAlt: '딥러닝 CNN 및 시계열 수요 예측 모델',
  },
  {
    id: 'project-clip-fashion',
    category: 'ai',
    categoryLabel: '멀티모달 AI · 검색',
    title: 'CLIP Fashion Search — 멀티모달 이미지·텍스트 패션 검색',
    shortTitle: 'CLIP Fashion Search',
    subtitle:
      'OpenAI CLIP 임베딩 공간을 활용해 자연어 설명이나 이미지로 유사한 패션 아이템을 즉시 찾아내는 시맨틱 검색 엔진',
    role: 'AI 엔지니어 · Python 개발',
    period: '2026 프로젝트',
    summary:
      '기존 키워드 태그 매칭의 한계를 넘기 위해 CLIP 모델로 이미지와 텍스트를 동일 벡터 공간에 임베딩하고, 코사인 유사도 기반으로 원하는 스타일의 의류를 검색하는 파이프라인을 구현했습니다.',
    architectureHighlights: [
      'CLIP 비전-언어 인코더를 활용한 패션 데이터셋 벡터 임베딩 추출 및 인덱싱',
      '텍스트 쿼리 ↔ 이미지 및 이미지 ↔ 이미지 간 코사인 유사도 랭킹 구현',
      'RAG 기반 멀티모달 검색 구조로의 확장을 고려한 임베딩 파이프라인 모듈화',
    ],
    logObservabilityUsed: ['Embedding Cosine Similarity Score', 'Inference Latency Trace'],
    keyOutcome: '멀티모달 임베딩 기반 텍스트-이미지 교차 패션 검색 프로토타입 완성',
    techStack: ['Python', 'CLIP', 'PyTorch', 'Vector Search', 'Multimodal AI'],
    githubUrl: 'https://github.com/cosohotmas/clip-fashion-search',
    coverImage: '/src/assets/images/project_ai_agents_visual_1795666502840.jpg',
    coverAlt: 'CLIP 멀티모달 벡터 검색 파이프라인',
  },
  {
    id: 'project-distil-whisper',
    category: 'ai',
    categoryLabel: '음성 AI · STT',
    title: 'Distil-Whisper — 경량 고속 음성 인식(STT) 파이프라인',
    shortTitle: 'Distil-Whisper',
    subtitle:
      '기존 Whisper 대비 최대 6배 빠른 추론 속도와 50% 경량화를 목표로 WER 1% 이내 정확도를 검증한 음성 인식 파이프라인',
    role: 'AI 모델 최적화 · Python',
    period: '2026 프로젝트',
    summary:
      '실시간 AI 서비스에서 STT 추론 지연이 전체 응답 병목이 되는 문제를 해결하기 위해 Distil-Whisper 아키텍처를 테스트하고, 음성 분할·추론 속도 및 단어 오류율(WER)을 계측했습니다.',
    architectureHighlights: [
      'Knowledge Distillation 기반 Whisper 경량 모델 추론 파이프라인 구성',
      '원본 Whisper 대비 모델 크기 50% 축소 및 추론 속도 6배 향상 벤치마크 검증',
      '음성 기반 LLM/RAG 에이전트 입력 계층과의 연동을 위한 전사 출력 포맷 정제',
    ],
    logObservabilityUsed: ['WER Benchmark Metrics', 'Audio Chunk Inference Timing'],
    keyOutcome: '경량 STT 파이프라인으로 추론 지연 단축 및 실시간 음성 인터페이스 기반 마련',
    techStack: ['Python', 'Distil-Whisper', 'PyTorch', 'HuggingFace', 'Audio Processing'],
    githubUrl: 'https://github.com/cosohotmas/distil-whisper',
    coverImage: '/src/assets/images/project_voice_cooking_visual_1795666504109.jpg',
    coverAlt: 'Distil-Whisper 고속 음성 인식 파이프라인',
  },
  {
    id: 'project-nlp-suite',
    category: 'data',
    categoryLabel: 'NLP · 데이터 분석',
    title: 'Seq2Seq 번역기 & 한국어 영화 리뷰 감성 분석',
    shortTitle: 'NLP & Sentiment Suite',
    subtitle:
      'KoNLPy(Okt) 형태소 분석·정규표현식 전처리·WordCloud/BarPlot 인터랙티브 분석기(Streamlit 라이브)와 Seq2Seq 신경망 번역 모델을 결합한 한국어 NLP 파이프라인',
    role: 'AI / NLP 개발 · Streamlit 배포',
    period: '2026 프로젝트',
    summary:
      '자연어 토큰화, 불용어 정제, 시퀀스 패딩부터 Seq2Seq 인코더-디코더 학습 및 한국어 영화 리뷰 텍스트 분석까지 NLP 핵심 파이프라인을 구현했습니다.\n\n라이브 Streamlit 웹앱(한국어 영화 리뷰 분석기)에서는 TXT 리뷰 파일을 업로드하면 정규표현식 한글 정제 및 KoNLPy(Okt) 형태소·품사 필터링, 사용자 지정 불용어 제거, 상위 N개 단어·최소 길이·최소 빈도 슬라이더 조정을 거쳐 BarPlot·WordCloud 시각화와 상위 단어 CSV·PNG 다운로드를 즉시 제공합니다.',
    architectureHighlights: [
      '정규표현식 한글 정제 → KoNLPy(Okt) 형태소 분석·품사 필터링 → 사용자 정의 불용어(쉼표 구분) 제거 및 빈도 집계 파이프라인 구현',
      'Streamlit 인터랙티브 대시보드(상위 N개·최소 단어 길이·최소 빈도 파라미터 조절) 및 Matplotlib BarPlot · WordCloud 시각화 · CSV/PNG 결과 다운로드 지원',
      'Seq2Seq 인코더-디코더 신경망 번역 모델 학습 및 Pandas·Seaborn 기반 대용량 리뷰 데이터 분포 탐색 적용',
    ],
    logObservabilityUsed: ['KoNLPy Okt Token Frequency Stats', 'BarPlot & WordCloud Export', 'Validation Loss Curves'],
    keyOutcome: '한국어 텍스트 전처리·형태소 분석·시각화 Streamlit 웹앱 라이브 배포 및 Seq2Seq NLP 파이프라인 구축',
    techStack: ['Python', 'Streamlit', 'KoNLPy (Okt)', 'PyTorch', 'Seq2Seq', 'WordCloud', 'Pandas'],
    githubUrl: 'https://github.com/cosohotmas/korean-movie-review-analysis',
    demoUrl: 'https://korean-movie-review-analysis.streamlit.app/',
    coverImage: '/assets/aistudio/korean_movie_review_live.jpg',
    coverAlt: '한국어 영화 리뷰 분석기 Streamlit 라이브 서비스 화면',
    gallery: [
      {
        url: '/assets/aistudio/korean_movie_review_live.jpg',
        label: '01. 한국어 영화 리뷰 분석기 (Streamlit 라이브)',
        caption:
          'TXT 리뷰 업로드, 상위 N개 단어·최소 단어 길이·최소 빈도 슬라이더 및 불용어 커스텀 입력을 지원하는 Streamlit 웹 인터페이스입니다.',
      },
      {
        url: '/assets/aistudio/korean_movie_review_result.jpg',
        label: '02. KoNLPy 형태소 분석 완료 · 상위 단어 테이블',
        caption:
          '리뷰 텍스트 파일 업로드 후 KoNLPy(Okt) 형태소 분석과 불용어 필터링이 완료되어 상위 빈도 단어 목록 및 CSV/PNG 다운로드로 이어지는 실행 화면입니다.',
      },
    ],
  },
  {
    id: 'project-kwater-drone',
    category: 'fullstack',
    categoryLabel: '실무 프로젝트 · 관제',
    title: 'K-water 드론 기반 댐 시설물 시계열 관제 시스템',
    shortTitle: 'K-water 드론 관제',
    subtitle:
      '국내 기술 드론의 시설물 촬영 데이터와 카카오맵 API를 연동해 시간대별 상태 변화를 추적하는 시계열 관리 시스템',
    role: '웹 시스템 개발 · API 연동',
    period: '2021.09 – 2022.09',
    summary:
      '한국수자원공사(K-water) 시설물 점검 현장에서 드론이 촬영한 위치·영상 데이터를 지도 위에 시각화하고, 시계열 이력을 비교 관리할 수 있도록 웹 관제 인터페이스를 구축했습니다.',
    architectureHighlights: [
      '카카오맵(KakaoMap) API 기반 댐 시설물 GPS 마커 및 구역별 오버레이 시각화',
      '촬영 일시별 점검 이미지·메타데이터 시계열 조회 및 변화 추적 워크플로우 구현',
      '현장 점검 담당자가 직관적으로 이력을 탐색할 수 있는 UI/UX 설계',
    ],
    logObservabilityUsed: ['GPS Coordinate Sync Logs', 'Map API Response Trace'],
    keyOutcome: '드론 촬영 데이터와 지도 API를 결합한 시설물 시계열 모니터링 체계 구축',
    techStack: ['JavaScript', 'KakaoMap API', 'Time-Series Data', 'Web Dashboard'],
    githubUrl: 'https://github.com/cosohotmas',
    coverImage: '/src/assets/images/project_industrial_mes_visual_1795666503660.jpg',
    coverAlt: '드론 시설물 관제 및 시계열 모니터링',
  },
  {
    id: 'project-bike-mnist',
    category: 'data',
    categoryLabel: '데이터 · 딥러닝 웹',
    title: '서울 자전거 수요 예측기 & MNIST CNN 웹 앱',
    shortTitle: 'Bike & MNIST Web',
    subtitle:
      '기상·시간 데이터를 활용한 자전거 대여량 예측 앱(bike-ai)과 실시간 손글씨 숫자 판별 앱(ai-mnist-cnn)',
    role: '모델 학습 · Streamlit 풀스택 배포',
    period: '2026.07',
    summary:
      '학습된 PyTorch 모델을 Jupyter Notebook 안에만 두지 않고 누구나 브라우저에서 직접 입력 값을 바꾸며 결과를 확인할 수 있도록 경량 웹 서비스로 배포했습니다.',
    architectureHighlights: [
      '서울 자전거 대여 데이터 결측치·이상치 정제 및 시간/날씨 파생 피처 생성',
      '사용자가 직접 숫자 이미지를 업로드/입력해 CNN 예측 확률 분포를 확인하는 UI',
      'Streamlit Cloud 독립 배포로 상시 데모 접속 환경 제공',
    ],
    logObservabilityUsed: ['Feature Correlation Matrix', 'Prediction Confidence Score'],
    keyOutcome: '독립된 2종의 AI 체험 웹 서비스(bike-ai, ai-mnist-cnn) 상시 배포 운영',
    techStack: ['Python', 'PyTorch', 'CNN', 'Streamlit', 'NumPy', 'Pandas'],
    githubUrl: 'https://github.com/cosohotmas/bike',
    demoUrl: 'https://bike-ai.streamlit.app/',
    coverImage: '/src/assets/images/project_industrial_mes_visual_1795666503660.jpg',
    coverAlt: '서울 자전거 수요 예측 및 MNIST CNN 웹 앱',
  },
];

export const POSTMORTEMS: PostmortemCase[] = [
  {
    id: 'postmortem-rag-hallucination',
    index: 'Case 01',
    title: 'RAG 파이프라인: 근거 없는 LLM 환각 응답 차단 및 출처 강제',
    category: 'LLM & RAG Guardrail',
    symptom: '검색된 문서(Context)에 없는 수치나 정책을 LLM이 사전 학습 기억으로 지어내어 잘못된 답변을 반환하는 현상 발생',
    logClue: 'LangGraph Trace에서 Retriever 반환 청크 유사도(score < 0.42)가 낮은 상태에서도 Generator가 단정적 응답을 생성함을 포착',
    rootCause: '검색 유사도 임계치 필터(Threshold Gate) 부재 및 출력 스키마 검증 없이 자유 텍스트를 그대로 반환한 구조',
    solution: 'LangGraph 조건부 엣지에 Relevance Grader 노드를 추가해 저신뢰 청크를 걸러내고, 출처 ID 인용을 Pydantic 스키마로 강제',
    impact: '근거 없는 환각 응답 차단 및 출처 검증 통과율 대폭 향상, 검색 실패 시 안전한 재질문/폴백 안내 제공',
    metricsBefore: '저신뢰 문서에서도 단정 응답 생성',
    metricsAfter: '유사도 게이트 + 출처 인용 스키마 강제',
    techStack: ['Python', 'LangGraph', 'RAG', 'Pydantic', 'LLM'],
    filename: 'rag_guardrail_graph.py',
    beforeCode: `# [문제 원인] 검색 결과 검증 없이 바로 LLM에 전달하여 환각 발생
docs = vector_store.similarity_search(query, k=4)
response = llm.invoke(f"Context: {docs}\\nQuestion: {query}")
return response.content`,
    afterCode: `# [근본 해결] LangGraph 조건부 분기 + 유사도 임계치 & 출처 스키마 강제
scored_docs = vector_store.similarity_search_with_score(query, k=4)
valid_docs = [doc for doc, score in scored_docs if score >= 0.72]
if not valid_docs:
    return GroundedAnswer(answer="관련 문서를 찾지 못했습니다.", citations=[])
return structured_llm.invoke(build_cited_prompt(valid_docs, query))`,
  },
  {
    id: 'postmortem-data-preprocessing',
    index: 'Case 02',
    title: '수요 예측 모델: 데이터 누수(Leakage) 제거 및 통계 기반 피처 정제',
    category: 'Data Preprocessing',
    symptom: '학습 검증(Validation) 정확도는 높게 나왔으나 실제 신규 기상 입력 테스트에서 예측 오차가 급격히 증가',
    logClue: 'Seaborn 분포 플롯과 상관행렬 점검 중 타깃 대여량과 직결된 사후 집계 컬럼 및 결측치 전처리 순서 오류 발견',
    rootCause: 'Train/Test 분할 이전에 전체 데이터셋 기준으로 스케일링과 결측치 대체를 수행해 분포 정보가 누수됨',
    solution: 'Scikit-learn Pipeline 내부로 전처리(Imputer, StandardScaler)를 캡슐화해 Train 폴드에만 fit을 수행하도록 재구성',
    impact: '실제 테스트 환경에서 예측 일관성 확보 및 재현 가능한 ML 전처리 파이프라인 정립',
    metricsBefore: 'Data Leakage로 실측 오차 편차 큼',
    metricsAfter: 'Pipeline 격리로 안정적 일반화 성능 확보',
    techStack: ['Python', 'Pandas', 'Scikit-learn', 'Seaborn', 'Statistics'],
    filename: 'bike_demand_pipeline.py',
    beforeCode: `# [문제 원인] 분할 전 전체 데이터 스케일링으로 Data Leakage 발생
X_scaled = StandardScaler().fit_transform(df[features])
X_train, X_test, y_train, y_test = train_test_split(X_scaled, df[target])
model.fit(X_train, y_train)`,
    afterCode: `# [근본 해결] Train/Test 분할 후 Scikit-learn Pipeline으로 전처리 격리
X_train, X_test, y_train, y_test = train_test_split(df[features], df[target], test_size=0.2)
pipeline = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler()),
    ("regressor", model),
])
pipeline.fit(X_train, y_train)`,
  },
  {
    id: 'postmortem-langgraph-loop',
    index: 'Case 03',
    title: 'LangGraph 멀티스텝 에이전트: 무한 재시도 루프 및 상태 유실 방지',
    category: 'Agent Orchestration',
    symptom: '툴 호출 검증이 실패할 경우 에이전트가 동일 검색 쿼리를 반복 호출하며 토큰 비용과 응답 지연이 폭증',
    logClue: 'Graph State 이벤트 로그에서 retry_count 증가 없이 동일 노드(researcher → critic → researcher)가 10회 이상 순환됨을 확인',
    rootCause: 'StateGraph 상태 객체에 반복 횟수 상한(max_retries)과 직전 실패 피드백 누적이 없어 동일 판단을 반복함',
    solution: 'AgentState에 retry_count와 error_feedback 필드를 추가하고, 조건부 엣지에서 상한 도달 시 Fallback 요약 노드로 강제 종료',
    impact: '무한 루프 0건 달성, 불필요한 LLM 토큰 소모 차단 및 예측 가능한 응답 시간 보장',
    metricsBefore: '검증 실패 시 무한 루프 · 타임아웃 위험',
    metricsAfter: 'max_retries 가드 · 결정적 종료 보장',
    techStack: ['Python', 'LangGraph', 'StateGraph', 'LLM', 'FastAPI'],
    filename: 'agent_loop_guard.py',
    beforeCode: `# [문제 원인] 재시도 상한 없이 상태 결과만으로 루프 분기
def route_review(state: AgentState):
    if state["needs_revision"]:
        return "developer"
    return "reporter"`,
    afterCode: `# [근본 해결] retry_count 상한 및 피드백 컨텍스트 기반 안전 종료
def route_review(state: AgentState):
    if state["needs_revision"] and state["retry_count"] < 3:
        return "developer"
    return "fallback_reporter" if state["needs_revision"] else "reporter"`,
  },
  {
    id: 'postmortem-stt-latency',
    index: 'Case 04',
    title: '음성 AI 파이프라인: Distil-Whisper 도입을 통한 STT 추론 병목 개선',
    category: 'Inference & Deployment',
    symptom: '대용량 음성 입력을 전사할 때 기존 모델의 추론 지연으로 후속 LLM 응답까지 체감 대기 시간이 크게 길어짐',
    logClue: '오디오 전처리 ~ 디코딩 구간 프로파일링 결과 전체 파이프라인 지연의 65% 이상이 STT 디코더 단계에서 발생',
    rootCause: '단일 대형 모델에 긴 오디오 청크를 동기식으로 처리하며 경량화·배치 분할이 적용되지 않음',
    solution: 'Distil-Whisper 경량 모델 전환 및 청크 단위 스트리밍 전처리 적용으로 정확도(WER 1% 이내)를 유지하며 속도 개선',
    impact: '음성 인식 속도 최대 6배 향상 및 모델 크기 50% 절감으로 웹 서비스 연동 가능 수준 확보',
    metricsBefore: '대형 모델 동기 추론 지연 누적',
    metricsAfter: '6x 빠른 추론 · 모델 50% 경량화',
    techStack: ['Python', 'Distil-Whisper', 'PyTorch', 'HuggingFace'],
    filename: 'stt_distil_inference.py',
    beforeCode: `# [문제 원인] 대형 Whisper 모델로 전체 오디오를 블로킹 추론
model = WhisperForConditionalGeneration.from_pretrained("openai/whisper-large-v2")
result = model.generate(input_features)  # 긴 지연 발생`,
    afterCode: `# [근본 해결] Distil-Whisper + 청크 파이프라인으로 고속 추론
pipe = pipeline(
    "automatic-speech-recognition",
    model="distil-whisper/distil-large-v2",
    chunk_length_s=25,
    batch_size=8,
)`,
  },
];

export const LOG_PRESETS: LogPreset[] = [
  {
    id: 'preset-rag',
    label: 'RAG 저신뢰 청크 & 환각 응답 발생',
    category: 'RAG & LLM',
    log: `2026-10-14T09:41:12.310Z [WARN] [rag-retriever] Top-k similarity scores below threshold: [0.38, 0.34, 0.29] for query="환불 예외 규정"
2026-10-14T09:41:13.840Z [ERROR] [output-validator] CitationMismatchError: Claimed reference [DOC-99] not found in retrieved context chunks.`,
    hiddenClue: 'Retriever 유사도가 모두 0.40 미만인데도 LLM Generator가 존재하지 않는 문서 번호 [DOC-99]를 인용한 시점',
    rootCause: '검색 유사도 Threshold Gate 부재와 출력 단계 Citation 화이트리스트 검증 미적용',
    guardCode: 'score >= 0.72 필터링 후 빈 컨텍스트면 즉시 "근거 문서 없음" 분기 + Pydantic validator로 retrieved_ids 외 인용 차단',
    uxStrategy: '확신 없는 답변을 그럴듯하게 지어내지 않고, 확인된 문서 범위와 추가 질문 가이드를 투명하게 안내합니다.',
    preventionMetric: 'CitationMismatchError 0건 & Groundedness Score >= 95%',
  },
  {
    id: 'preset-langgraph',
    label: 'LangGraph 에이전트 무한 재시도 루프',
    category: 'LangGraph Flow',
    log: `2026-10-14T11:05:02.114Z [INFO] [langgraph-runner] node=critic status=NEEDS_FIX iteration=9
2026-10-14T11:05:04.402Z [WARN] [token-budget] Token usage exceeded 24,000 tokens on thread_id=th_881a
2026-10-14T11:05:04.405Z [ERROR] [langgraph-runner] GraphRecursionError: Recursion limit of 12 reached without reaching END.`,
    hiddenClue: 'iteration=9까지 반복되는 동안 동일 쿼리·동일 컨텍스트로 Critic와 Developer가 교착 상태에 빠진 패턴',
    rootCause: 'AgentState에 retry_count 상한과 실패 사유 누적(error_feedback)이 없어 조건부 엣지가 END로 수렴하지 못함',
    guardCode: 'StateGraph 조건부 엣지에 retry_count < 3 상한 적용 + recursion_limit 명시 + 초과 시 partial_summary 노드로 안전 회수',
    uxStrategy: '사용자가 타임아웃 에러 화면을 보지 않고, 현재까지 수집된 검증 결과와 함께 재실행 옵션을 받을 수 있습니다.',
    preventionMetric: 'GraphRecursionError 0건 & 요청당 평균 토큰 상한 준수',
  },
  {
    id: 'preset-inference',
    label: 'PyTorch / API 추론 타임아웃 및 전처리 불일치',
    category: 'Data & Inference',
    log: `2026-10-14T15:22:19.002Z [WARN] [ml-inference] Feature schema drift detected: missing key 'humidity_lag_1'
2026-10-14T15:22:24.890Z [ERROR] [fastapi-gateway] Inference latency 5890ms exceeded SLA threshold (2000ms) -> 504 Timeout`,
    hiddenClue: '학습 시 사용한 파생 피처(humidity_lag_1)가 추론 요청 페이로드에서 누락되고 동기 추론이 블로킹된 지점',
    rootCause: '학습 전처리 로직과 서빙 API 전처리 로직이 분리되어 스키마 불일치가 발생하고, 모델 싱글톤 캐싱이 누락됨',
    guardCode: '학습-서빙 공용 Scikit-learn Pipeline 직렬화 + FastAPI lifespan에서 모델 1회 프리로드 및 Pydantic 입력 스키마 검증',
    uxStrategy: '입력값 검증 오류는 즉시 친절한 필드 안내로 반환하고, 워밍업된 모델로 300ms 이내 예측 결과를 제공합니다.',
    preventionMetric: '추론 p95 지연 < 350ms & 스키마 불일치 0건',
  },
];

export const ARSENAL_TOOLS: ArsenalTool[] = [
  {
    id: 'tool-python-fastapi',
    category: 'ai',
    categoryLabel: 'AI · LLM Core',
    name: 'Python / FastAPI',
    focus: 'AI Serving & Async API',
    summary: '비동기 AI 백엔드 구축, Pydantic 입출력 계약 검증, 모델 추론 API 서빙',
    appliedIn: ['AETHER AI Agent', '밤의 서재 (Bam-Seojae)', 'Distil-Whisper'],
    capabilityNote: '요청 경계에서 Pydantic으로 스키마를 검증해 잘못된 페이로드가 AI 모델로 유입되지 않도록 차단합니다.',
    proficiency: 95,
  },
  {
    id: 'tool-llm-rag',
    category: 'ai',
    categoryLabel: 'AI · LLM Core',
    name: 'Gemini / LLM / RAG Pipeline',
    focus: 'Grounded Generation',
    summary: 'Gemini API 기반 문서·규정 청킹, 지식 그래프 연동 및 유사도 게이트 기반 근거 답변 생성',
    appliedIn: ['CineMetric', '집밖은여행 (Jibak-eun Travel)', 'AETHER AI Agent'],
    capabilityNote: '공식 약관·문서 원문 출처와 임계치 게이트를 결합해 환각(Hallucination)을 구조적으로 줄입니다.',
    proficiency: 92,
  },
  {
    id: 'tool-langgraph',
    category: 'ai',
    categoryLabel: 'AI · LLM Core',
    name: 'LangGraph / LangChain',
    focus: 'Stateful Agent Flow',
    summary: 'StateGraph 기반 다단계 에이전트 오케스트레이션, 조건부 분기 및 재시도 상한 제어',
    appliedIn: ['Agent Loop Guardrail', 'Multi-Step AI Workflow'],
    capabilityNote: '단일 프롬프트 호출이 아닌 상태 전이 그래프로 에이전트의 판단·검증·폴백 흐름을 제어합니다.',
    proficiency: 88,
  },
  {
    id: 'tool-pytorch-ml',
    category: 'ai',
    categoryLabel: 'AI · LLM Core',
    name: 'PyTorch / Scikit-learn / Pandas',
    focus: 'ML · DL & Data Prep',
    summary: 'CNN 이미지 분류, 시계열 수요 예측, 통계적 결측치·이상치 정제 및 Pipeline 격리',
    appliedIn: ['MNIST CNN', '서울 자전거 수요 예측기', '한국어 영화 리뷰 감성 분석'],
    capabilityNote: 'Train/Test 누수를 막는 전처리 파이프라인과 재현 가능한 모델 평가 체계를 구현합니다.',
    proficiency: 90,
  },
  {
    id: 'tool-react-ts',
    category: 'backend',
    categoryLabel: 'Full-Stack · API',
    name: 'React / Next.js / TypeScript',
    focus: 'End-to-End Frontend',
    summary: 'AI 결과를 직관적으로 전달하는 타입 안전 UI, 3분할 체크리스트 및 실시간 오디오 스트리밍 UI',
    appliedIn: ['CineMetric', '집밖은여행 (Jibak-eun Travel)', '밤의 서재 (Bam-Seojae)'],
    capabilityNote: '복잡한 AI 추론 결과와 실시간 스트리밍 상태를 사용자가 즉시 이해하고 조작할 수 있는 화면으로 구현합니다.',
    proficiency: 90,
  },
  {
    id: 'tool-api-data',
    category: 'backend',
    categoryLabel: 'Full-Stack · API',
    name: 'REST API / Firestore / SQL · 공공데이터',
    focus: 'Data Integration',
    summary: 'Firestore 실시간 주문·로그 연동, 외부 공공 API 수집·정규화 및 지도 기반 시계열 관제',
    appliedIn: ['집밖은여행 (Jibak-eun Travel)', 'K-water 드론 관제', 'OpenNadeuli'],
    capabilityNote: '실시간 데이터베이스와 외부 API 응답 편차·결측 필드를 안전하게 방어하며 데이터 정합성을 유지합니다.',
    proficiency: 87,
  },
  {
    id: 'tool-observability',
    category: 'observability',
    categoryLabel: 'Observability · Infra',
    name: 'Observability (Logging · Tracing · Eval)',
    focus: 'Runtime Visibility',
    summary: '5대 운영 로그, 서비스 가용성/예산 진단, LLM 유사도 스코어 추적 및 WER/Loss 계측',
    appliedIn: ['집밖은여행 (#admin-console)', '밤의 서재 (Bam-Seojae)', 'LangGraph Trace'],
    capabilityNote: '보이지 않는 모델 내부와 운영 로그·예산·전환 수치를 계측해 감이 아닌 근거로 성능을 개선합니다.',
    proficiency: 88,
  },
  {
    id: 'tool-deploy',
    category: 'observability',
    categoryLabel: 'Observability · Infra',
    name: 'Vercel / Streamlit / Docker / Git',
    focus: 'Serverless & Container',
    summary: '서버리스 웹 배포(Vercel), ML 데모 서빙(Streamlit), 컨테이너 기반 일관된 실행 환경',
    appliedIn: ['CineMetric', '집밖은여행 (Jibak-eun Travel)', 'AETHER AI Agent'],
    capabilityNote: '로컬 실험 코드를 누구나 접속할 수 있는 라이브 서비스로 빠르게 배포하고 운영 로그를 관리합니다.',
    proficiency: 89,
  },
];
