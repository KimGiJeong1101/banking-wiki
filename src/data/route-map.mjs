// 첫 화면의 노선도와 글 위쪽의 현재 위치 표시가 함께 쓰는 업무 단계.
// 업무 글의 단계나 주소를 바꾸면 여기도 고친다. id는 theme.css의 --topic-<id> 색 이름과 같아야 한다.
export const lines = [
  {
    id: 'deposit',
    label: '수신',
    description: '돈을 맡는 업무',
    stations: [
      { label: '계좌 개설', href: '/deposit/account/' },
      { label: '이자 계산', href: '/terms/deposit-interest/' },
      { label: '만기', href: '/deposit/account/' },
      { label: '중도해지', href: '/terms/early-termination/' },
    ],
  },
  {
    id: 'loan',
    label: '여신',
    description: '돈을 빌려주는 업무',
    stations: [
      { label: '심사', href: '/loan/screening/' },
      { label: '약정', href: '/loan/screening/' },
      { label: '실행', href: '/terms/booking/' },
      // 갚지 못하면 채권 관리로 갈라지는 단계
      { label: '상환', href: '/terms/repayment-method/', branch: true },
      { label: '완납', href: '/terms/loan-payoff/' },
    ],
  },
  {
    id: 'collection',
    label: '채권 관리',
    description: '못 갚은 돈을 돌려받는 업무',
    stations: [
      { label: '연체', href: '/terms/delinquency/' },
      { label: '기한의 이익 상실', href: '/terms/acceleration/' },
      { label: '추심', href: '/terms/debt-collection/' },
      { label: '법적 절차', href: '/collection/legal-procedure/' },
      { label: '상각·매각', href: '/terms/write-off/' },
    ],
  },
];
