// 협회 기본 정보 단일 출처 (NAP 일관성: 이름·주소·연락처를 여기서만 관리)
export const site = {
  name: '한국AI평생교육협회',
  shortName: 'KAILL',
  tagline: '검증된 AI 교육 강사를 양성하고, 기업·기관에 연결하는 협회',
  description:
    '한국AI평생교육협회는 검증된 AI 교육 강사를 기업·공공기관·학교에 출강 연계하고, 강사양성과정을 통해 현장에 투입 가능한 강사를 배출합니다.',
  representative: '정경', // 협회장
  regNumber: '601-82-81762', // 고유번호
  // 연락처 — 값이 있으면 푸터·문의 페이지·구조화 데이터에 자동 노출됩니다.
  phone: '010-9727-6345' as string,
  email: 'kaileakr@gmail.com' as string,
  address: '강원특별자치도 원주시 입춘로 45, A동 609호' as string,
  // 사이트 배포 후 실제 도메인으로 교체 (JSON-LD·OG에 사용)
  url: 'https://www.kailea.kr',
  // SNS 채널 — 값이 있으면 헤더·푸터에 자동 노출됩니다. (빈 값은 숨김)
  social: {
    youtube: 'https://www.youtube.com/@kaileakr' as string,
    instagram: 'https://www.instagram.com/kailea_edu' as string,
    blog: '' as string,
  },
} as const;

// ─────────────────────────────────────────────────────────────────────────
// 문의 폼 → Google Sheets 연동 엔드포인트
// Google Apps Script 웹앱 배포 후 받은 URL(https://script.google.com/macros/s/.../exec)을
// 아래에 붙여넣으면 세 폼(B2B·양성·일반)의 문의가 구글 시트에 자동 누적됩니다.
// 설정 방법: docs/문의폼-구글연동-설정.md 참고.
// 비워두면(''): 실제 전송 없이 성공 화면만 표시하는 데모 상태로 동작합니다.
// ─────────────────────────────────────────────────────────────────────────
export const INQUIRY_ENDPOINT = 'https://script.google.com/macros/s/AKfycby1HcAqGwRSZqhESJZ8b0r6DMuDAinf9jx3ZKv4U8NndOV_NDgVCkYV_Sr-euGltK0v/exec';

// 발급물 성격 고지 문구 (소비자 오인 방지 — 푸터·강사양성 페이지 공용)
export const CERT_DISCLAIMER =
  '본 협회가 발급하는 수료증·강사증은 협회 자체 발급 증서이며, 국가자격 또는 자격기본법에 따라 등록된 민간자격이 아닙니다.';

// ─────────────────────────────────────────────────────────────────────────
// 출강 후기 → Google Apps Script 연동 엔드포인트 (문의 폼과 별개)
// docs/review-apps-script.gs 를 배포해서 받은 웹앱 URL(.../exec)을 넣으면
//   - /review/ 페이지에서 쓴 후기가 저장되고
//   - 자동검사를 통과한 후기가 '강사 출강' 페이지 '출강 후기'에 바로 표시됩니다.
// 비워두면(''): 후기 영역은 숨겨지고, 후기 작성 페이지는 '준비 중'으로 표시됩니다.
// 설정 방법: docs/후기-구글연동-설정.md
// ─────────────────────────────────────────────────────────────────────────
export const REVIEW_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzGB3zJQxcfletJtsjzTGeC6ffQpln_tOguIO_TsUc8pDGyntdnInfW08DSYvKvjMOj/exec';
