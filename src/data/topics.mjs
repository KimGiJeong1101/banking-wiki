// 용어 사전의 주제 묶음. 왼쪽 메뉴와 용어 사전 화면이 이 목록을 함께 쓴다.
// 용어 글을 추가하면 알맞은 주제에 파일 이름을 넣는다. 빠지거나 겹치면 빌드가 실패한다.
// id는 theme.css의 --topic-<id> 색 이름과 같아야 한다.
export const topics = [
  {
    id: 'basic',
    label: '기본',
    terms: [
      'loan', // 여신
      'deposit', // 수신
      'interest-margin', // 예대마진
    ],
  },
  {
    id: 'loan',
    label: '대출',
    terms: [
      'dsr', // DSR(총부채원리금상환비율)
      'ltv', // LTV(담보인정비율)
      'floating-mortgage', // 근저당
      'booking', // 기표
      'repayment-method', // 상환 방식
      'overdraft-loan', // 종합통장대출(마이너스통장)
      'refinancing', // 대환
      'withdrawal-right', // 청약철회권
      'prepayment-fee', // 중도상환수수료
      'interest-calculation', // 이자 계산
      'late-interest', // 연체이자
      'maturity-extension', // 만기 연장
      'loan-payoff', // 완납
      'credit-score', // 신용평점
      'guarantor', // 보증인
      'loan-rate', // 대출 금리
      'rate-cut-request', // 금리인하 요구권
      'loan-broker', // 대출모집인
      'loan-incidental-costs', // 대출 부대비용
      'virtual-account', // 가상계좌
      'guaranteed-loan', // 보증부대출
      'income-verification', // 소득 확인
      'collateral-valuation', // 담보 평가
      'pledge', // 질권
      'payment-application', // 변제충당
      'bill-discount', // 어음할인과 표지어음
      'interest-refund', // 환출이자
      'credit-inquiry-consent', // 신용정보 조회와 동의
      'electronic-agreement', // 전자약정과 전자서명
      'securities-backed-loan', // 유가증권담보대출과 스탁론
      'auto-secured-loan', // 자동차담보대출
      'mid-rate-loan', // 중금리대출과 서민금융상품
      'card-and-installment-finance', // 카드론·현금서비스·할부·리스
      'jeonse-loan', // 전세자금대출과 전세권
      'loan-approval', // 승인과 전결
      'property-register', // 등기부 보는 법
      'multiple-debtor', // 다중채무자
      'payment-guarantee', // 지급보증과 대지급
      'payment-dates', // 약정일·이수일·기산일
      'automatic-debit', // 자동이체와 출금동의
      'mydata', // 스크래핑과 마이데이터
      'business-verification', // 사업자 확인
      'collateral-trust', // 담보신탁
      'financial-statements', // 재무제표 보는 법
      'debt-assumption', // 채무인수
      'group-loan', // 집단대출과 중도금대출
      'linked-investment', // 온투업과 연계투자
    ],
  },
  {
    id: 'collection',
    label: '연체와 회수',
    terms: [
      'delinquency', // 연체
      'acceleration', // 기한의 이익 상실
      'debt-collection', // 추심
      'debt-adjustment', // 채무조정
      'subrogation', // 대위변제
      'personal-rehabilitation', // 개인회생
      'write-off', // 상각
      'loan-sale', // 채권 매각
      'payment-order', // 지급명령
      'provisional-attachment', // 가압류
      'auction', // 경매
      'statute-of-limitations', // 소멸시효
      'delinquency-record', // 연체정보 등록
      'ccrs-debt-adjustment', // 신용회복위원회 채무조정
      'personal-bankruptcy', // 개인파산
      'debt-inheritance', // 채무 상속
      'loan-incident', // 사고관리(채권)
      'collection-outsourcing', // 추심 위탁
      'written-off-loan', // 특수채권과 소각
      'repayment-deferral', // 상환유예
      'notarial-deed', // 공증과 공정증서
      'fraudulent-transfer', // 사해행위 취소
    ],
  },
  {
    id: 'deposit',
    label: '예금',
    terms: [
      'deposit-protection', // 예금자보호
      'deposit-types', // 예금과 적금
      'deposit-interest', // 예금 이자 계산
      'early-termination', // 중도해지
      'dormant-deposit', // 휴면예금
      'deposit-inheritance', // 예금 상속
      'deposit-secured-loan', // 예금담보대출
      'tax-favored-deposit', // 세금 우대 예금
      'cashiers-check', // 자기앞수표와 부도
      'transfer-methods', // 이체 방식과 이체 한도
      'living-expense-account', // 생계비계좌
    ],
  },
  {
    id: 'ledger',
    label: '장부와 건전성',
    terms: [
      'asset-soundness', // 자산건전성 분류
      'loan-loss-provision', // 대손충당금
      'suspense-receipt', // 가수금
      'business-day', // 영업일
      'voucher', // 전표
      'account-title', // 계정과목
      'external-institutions', // 외부 연계 기관
      'bis-ratio', // BIS 자기자본비율
      'suspense-payment', // 가지급금
      'accumulated-balance', // 적수
      'delinquency-rate', // 연체율
      'credit-limit', // 신용공여 한도
      'miscellaneous-deposit', // 별단예금
      'accrued-interest', // 미수이자·미지급이자·선수이자
      'core-banking-system', // 원장과 계정계·정보계
      'system-abbreviations', // 금융 전산에서 자주 보는 약어
      'internal-control', // 책임자 승인과 내부통제
      'loan-to-deposit-ratio', // 예대율과 유동성비율
      'reserve-assets', // 지급준비자산
      'prompt-corrective-action', // 적기시정조치와 경영실태평가
      'business-area', // 영업구역과 대출 쏠림 한도
    ],
  },
  {
    id: 'protection',
    label: '고객 보호와 사고',
    terms: [
      'suitability', // 적합성·적정성 원칙
      'customer-verification', // 실명확인과 고객확인
      'personal-information-protection', // 개인정보 보호법
      'data-retention', // 개인정보 분리 보관과 파기
      'electronic-financial-transactions', // 전자금융거래법
      'financial-secrecy', // 금융거래 비밀보장
      'suspicious-transaction-report', // 의심거래·고액현금거래 보고
      'mistaken-transfer', // 착오송금
      'phishing-relief', // 보이스피싱 피해구제
      'agent-transaction', // 대리인 거래
      'terms-and-conditions', // 약관
      'complaint-handling', // 민원 처리
      'loss-report', // 분실·도난 신고
      'illegal-contract-termination', // 위법계약해지권
      'certificate-issuance', // 금융 증명서 발급
      'loan-block-service', // 여신거래 안심차단
      'tied-selling', // 구속성 예금(꺾기)
      'duty-to-explain', // 설명의무와 상품설명서
    ],
  },
];
