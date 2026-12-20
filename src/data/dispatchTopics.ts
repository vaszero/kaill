// 출강 가능 분야·주제 (기획서 4.2). 실제 커리큘럼에 맞춰 교체 가능.
export type DispatchTopic = {
  title: string;
  desc: string;
  keywords: string[];
};

export const dispatchTopics: DispatchTopic[] = [
  {
    title: '생성형 AI 실무 활용',
    desc: 'ChatGPT·Claude 등 생성형 AI를 업무에 바로 적용하는 실습 중심 교육. 프롬프트 설계, 문서·기획·보고 자동화.',
    keywords: ['ChatGPT', 'Claude', '프롬프트', '업무 자동화'],
  },
  {
    title: '직무별 AI 적용',
    desc: '기획·마케팅·영업·HR·개발 등 직무 맥락에 맞춘 AI 활용법. 부서 단위 맞춤 커리큘럼 설계.',
    keywords: ['마케팅 AI', 'HR', '기획', '직무 맞춤'],
  },
  {
    title: '노코드·업무 자동화',
    desc: '코딩 없이 반복 업무를 자동화하는 노코드 도구와 AI 결합. 생산성 즉시 향상.',
    keywords: ['노코드', '자동화', '생산성'],
  },
  {
    title: 'AI 윤리·안전한 활용',
    desc: '생성형 AI를 업무에 쓸 때 지켜야 할 기준 교육. 개인정보·기관 정보 입력 주의, 저작권, AI 사용 표기, AI 결과 검증까지. 2026년 시행된 인공지능기본법과 행정안전부 「공공부문 인공지능 윤리기준」을 반영합니다.',
    keywords: ['AI 윤리 교육', '개인정보·보안', 'AI 리터러시', '인공지능기본법'],
  },
  {
    title: '생성형 AI 콘텐츠 제작',
    desc: '이미지·영상·카피 등 생성형 AI 기반 콘텐츠 제작 실무. 브랜드·홍보 활용.',
    keywords: ['이미지 생성', '영상', '콘텐츠'],
  },
  {
    title: '경영진·리더 대상 AI 전략',
    desc: '조직 도입 관점의 AI 전략, 도입 로드맵과 리스크 관리. 임원·리더 세션.',
    keywords: ['AI 전략', '리더십', '도입'],
  },
];

// 출강 대상
export const dispatchAudiences: { title: string; desc: string }[] = [
  { title: '기업 임직원', desc: '대기업·중견·스타트업 직무 교육 및 전사 AI 역량 강화' },
  { title: '공공기관·지자체', desc: '공무원·공공기관 종사자 대상 AI 활용 교육' },
  { title: '학교·대학', desc: '초·중·고 및 대학 특강, 교직원 연수' },
  { title: '평생교육기관', desc: '평생학습관·도서관·문화센터 시민 대상 강좌' },
];

// 진행 프로세스 (문의 → 매칭 → 제안 → 출강 → 피드백)
export const dispatchProcess: { step: string; title: string; desc: string }[] = [
  { step: '01', title: '문의', desc: '출강 문의 폼이나 전화로 접수하면 담당자가 영업일 1~2일 안에 연락드립니다.' },
  { step: '02', title: '상담·강사 매칭', desc: '교육 목적·대상·인원·교육장 환경을 확인하고 맞는 강사를 매칭합니다.' },
  { step: '03', title: '제안서·견적', desc: '기관 맞춤 강의 구성안(커리큘럼)과 견적서를 보내 드립니다. 내부 결재용으로 쓰실 수 있습니다.' },
  { step: '04', title: '일정·계약 확정', desc: '일정과 진행 방식(대면·온라인)을 확정하고, 필요한 서류와 증빙 발행 방식을 안내드립니다.' },
  { step: '05', title: '교육 진행', desc: '협회 강사가 현장 또는 온라인에서 실습 중심으로 교육합니다.' },
  { step: '06', title: '마무리·후속 제안', desc: '만족도와 현장 반응을 점검하고, 필요하면 다음 단계 교육을 제안합니다.' },
];

// 교육 시간 구성 — 실제 운영 형태 기준. 인원·교육장 환경에 따라 조정.
export const dispatchFormats: { time: string; name: string; fit: string; take: string }[] = [
  {
    time: '1~2시간',
    name: '특강',
    fit: '전 직원·대규모 인원, AI를 처음 접하는 조직',
    take: '업무에 바로 쓸 수 있는 AI 활용 예시와 질문(프롬프트) 요령',
  },
  {
    time: '3~4시간',
    name: '반일 실습',
    fit: '부서·직무 단위, 노트북·스마트폰 실습이 가능한 교육장',
    take: '각자 업무로 직접 만들어 본 문서·홍보물 초안',
  },
  {
    time: '6~8시간',
    name: '하루 집중 과정',
    fit: '실무 담당자, 직무별로 깊게 다뤄야 하는 경우',
    take: '직무별 실습 결과물과 업무에 맞춘 활용 방법 정리',
  },
  {
    time: '2회 이상',
    name: '여러 회차 과정',
    fit: '단계별로 익혀야 하는 조직, 연간 교육 계획',
    take: '회차마다 쌓아 가는 실습 결과물, 다음 회차 전 복습',
  },
];
