# 저축은행 업무 위키 규칙

저축은행을 고객사로 둔 개발자가 여신·채권·수신 업무와 용어를 익히려고 만든 개인용 문서 사이트다. DB 없이 마크다운 파일로만 내용을 관리한다.

- 기술: Astro 7, Starlight, Mermaid 12
- 실행·빌드 방법과 Mermaid 버전을 고정한 이유는 `README.md`를 본다.

## 폴더

글은 모두 `src/content/docs/` 아래에 둔다. 업무 흐름을 중심에 두고 용어를 연결하는 구조다.

| 폴더 | 목적 |
|---|---|
| `start/` | 처음 보는 사람을 위한 큰 그림 |
| `loan/` | 여신: 상담부터 상환까지 |
| `collection/` | 채권 관리: 연체부터 상각·매각까지 |
| `deposit/` | 수신: 예금·적금, 이자, 만기·해지 |
| `operation/` | 공통 업무: 하루 마감, 회계 기록 |
| `regulation/` | 여러 업무에 걸친 법과 기준 |
| `terms/` | 용어 사전. 용어 하나에 파일 하나 |

메뉴는 폴더를 읽어 자동으로 만든다. 순서는 각 글의 `sidebar.order`로 정한다. 새 폴더를 만들 때만 `astro.config.mjs`의 메뉴에 추가한다. 용어 사전만 예외로, 메뉴의 묶음과 순서를 `src/data/topics.mjs`에서 정한다.

화면을 만드는 파일은 다음과 같다.

| 파일 | 목적 |
|---|---|
| `src/data/topics.mjs` | 용어의 주제 묶음. 왼쪽 메뉴와 용어 사전 화면이 함께 쓴다 |
| `src/data/route-map.mjs` | 업무 단계. 첫 화면의 노선도와 글 위쪽의 현재 위치가 함께 쓴다 |
| `src/components/` | 첫 화면, 용어 사전, 글 제목, 왼쪽 메뉴를 숨기는 버튼에 쓰는 부품. `Head.astro`, `PageTitle.astro`, `SiteTitle.astro`는 Starlight 기본 부품을 바꾼 것이라, Starlight를 올리면 다시 확인한다 |
| `src/styles/theme.css` | 색과 글자 크기. 밝은 화면과 어두운 화면의 색을 함께 고친다 |

## 다루는 범위

어느 저축은행에서나 통하는 업무 뼈대와 용어만 다룬다. 고객사마다 업무 방식이 조금씩 달라서, 깊은 업무 로직을 적으면 다른 곳에서는 틀린 정보가 되기 때문이다.

| 구분 | 처리 |
|---|---|
| 법과 감독규정으로 정해진 것 | 넣는다. 세부 예외는 있다는 것만 적는다 |
| 업무 성격상 순서가 정해지는 것(심사 → 약정 → 실행) | 큰 단계만 넣는다 |
| 업계에서 같은 뜻으로 쓰는 용어 | 넣는다 |
| 회사가 정하는 것(승인 권한, 심사 점수 기준, 화면, 데이터 구조) | 설명하지 않고, "저축은행마다 다를 수 있는 것"에 항목만 적는다 |

- 어디에 속하는지 확인할 수 없으면 글에 넣지 않고 사용자에게 묻는다.
- 용어의 뜻은 같아도 숫자는 업권마다 다를 수 있다. 규정 수치는 "저축은행 기준" 절에 적는다.

## 글 쓰는 기준

- 읽는 사람은 은행 일을 처음 해 보고, 평소에 은행 업무도 거의 보지 않은 사람이다. "만기", "등기", "영업일" 같은 말도 모른다고 보고 글마다 처음 나올 때 쉬운 말로 푼다. 금액이나 날짜가 들어간 예시를 든다.
- 용어 글은 뜻 바로 아래에 `:::tip[쉽게 말하면]`으로 일상에 빗댄 설명을 한두 문장 넣는다. 비유 때문에 뜻이 틀리게 전달되지 않는지 확인한다.
- 용어 글 순서: 쉬운 뜻 → 쉽게 말하면 → 예시 → 헷갈리는 용어 → 관련 업무 → 출처와 확인 상태 → 검색어. 필요하면 "저축은행 기준"과 "저축은행마다 다를 수 있는 것"을 중간에 넣는다. 본보기는 `src/content/docs/terms/acceleration.md`다.
- 업무 글 순서: 한 줄 요약 → 흐름도 → 단계별 설명 → 함께 알아 둘 규칙 → 저축은행마다 다를 수 있는 것 → 출처와 확인 상태 → 검색어. 본보기는 `src/content/docs/loan/screening.md`다.
- 흐름도는 Mermaid로 그린다. 단계가 넷 이상이면 휴대폰에서도 읽히게 세로(`flowchart TD`)로 그린다.
- 용어 글을 추가하면 `src/data/topics.mjs`의 알맞은 주제에 파일 이름을 넣고, 관련 업무 글에서 링크한다. 빠뜨리면 빌드가 실패한다. 용어 사전 화면의 설명은 글의 `description`에서 가져온다.
- 업무 단계나 글 주소를 바꾸면 `src/data/route-map.mjs`도 고친다.
- 아직 쓰지 않은 내용은 "작성 예정"으로 표시한다.
- 글 끝에 `검색어:` 줄을 둔다. 검색이 단어의 앞부분부터 찾기 때문에, "대손충당금"이면 "충당금"도 따로 적는다. 흐름도 안의 말은 검색되지 않으므로, 흐름도에만 있는 중요한 말도 적는다.

## 출처와 정확성

- 법, 비율, 금액, 기한은 기억으로 쓰지 않는다. 국가법령정보센터의 법령·규정 원문이나 금융위원회·금융감독원·예금보험공사 자료로 확인하고 쓴다. 검색 결과 요약이나 블로그만 보고 쓰지 않는다.
- "출처와 확인 상태"에는 확인한 날짜, 조문 번호와 링크, 개정일이나 시행일을 적는다.
- 공식 자료로 확인한 내용과 확인하지 않은 설명을 나눠 적는다. 확인하지 않은 것은 "공식 자료로 확인하지 않은 설명입니다"라고 쓴다. 확인하지 못한 것은 확인하지 못했다고 적는다.
- 규정 수치를 고칠 때는 같은 수치를 쓴 다른 글과 예시 계산도 찾아 함께 고친다.
- 별표 파일 링크(`flDownload.do?flSeq=...`)는 특정 개정본을 가리킨다. 글을 다시 확인할 때는 최신 개정본인지부터 본다.

## 넣지 않는 것

고객사 이름, 고객사 내부 규정과 화면, 실제 고객 데이터, 회사 코드는 넣지 않는다. 일반적인 업무 지식만 다룬다. 사용자가 질문하면서 이런 내용을 말해도 글에는 옮기지 않는다.

## 용어표

파일 이름과 주소에 쓰는 영어다. 새 용어는 글을 만들기 전에 여기에 먼저 넣는다.

| 한글 | 영어 | 메모 |
|---|---|---|
| 여신 | loan | |
| 수신 | deposit | |
| 채권 관리 | collection | 투자 상품 채권(bond)과 다름 |
| 심사 | screening | |
| 예대마진 | interest-margin | |
| 총부채원리금상환비율 | dsr | |
| 담보인정비율 | ltv | |
| 연체 | delinquency | |
| 기한의 이익 상실 | acceleration | 현장에서는 EOD라고도 부름 |
| 자산건전성 분류 | asset-soundness | |
| 대손충당금 | loan-loss-provision | |
| 예금자보호 | deposit-protection | |
| 적합성·적정성 원칙 | suitability | |
| 실명확인과 고객확인 | customer-verification | |
| 근저당 | floating-mortgage | |
| 기표 | booking | |
| 상환 방식 | repayment-method | |
| 종합통장대출 | overdraft-loan | 마이너스통장 |
| 대환 | refinancing | |
| 청약철회권 | withdrawal-right | |
| 중도상환수수료 | prepayment-fee | |
| 상환 | repayment | 대출 실행부터 만기까지 |
| 이자 계산 | interest-calculation | |
| 연체이자 | late-interest | |
| 만기 연장 | maturity-extension | |
| 완납 | loan-payoff | |
| 가수금 | suspense-receipt | |
| 회수 | recovery | 연체부터 회수까지의 흐름 |
| 추심 | debt-collection | 업무 전체인 채권 관리(collection)와 구분 |
| 채무조정 | debt-adjustment | |
| 대위변제 | subrogation | |
| 개인회생 | personal-rehabilitation | |
| 상각 | write-off | |
| 채권 매각 | loan-sale | 법에서는 채권 양도 |
| 법적 절차 | legal-procedure | 법원을 통한 회수 |
| 지급명령 | payment-order | 법에서는 독촉절차 |
| 가압류 | provisional-attachment | 압류(attachment)와 구분 |
| 경매 | auction | 부동산 경매만 다룸 |
| 소멸시효 | statute-of-limitations | |
| 계좌 | account | 계좌 개설부터 해지까지의 흐름 |
| 예금과 적금 | deposit-types | |
| 예금 이자 계산 | deposit-interest | 대출 이자 계산(interest-calculation)과 구분 |
| 중도해지 | early-termination | 예금·적금 기준 |
| 휴면예금 | dormant-deposit | |
| 법과 규제 한눈에 보기 | summary | `regulation/` 폴더. 다른 글의 법과 숫자를 모은 글이라, 원래 글의 수치를 고치면 함께 고침 |
| 대출의 종류 | types | `loan/` 폴더 |
| 신용평점 | credit-score | 흔히 신용점수 |
| 보증인 | guarantor | |
| 대출 금리 | loan-rate | |
| 금리인하 요구권 | rate-cut-request | |
| 공통 업무 | operation | 폴더 이름 |
| 마감 | daily-closing | 은행의 하루와 마감 |
| 영업일 | business-day | |
| 전표 | voucher | |
| 계정과목 | account-title | 고객 계좌(account)와 구분 |
| 외부 연계 기관 | external-institutions | |
| 연체정보 등록 | delinquency-record | |
| 신용회복위원회 채무조정 | ccrs-debt-adjustment | 금융회사가 직접 하는 채무조정(debt-adjustment)과 구분 |
| 개인파산 | personal-bankruptcy | |
| 채무 상속 | debt-inheritance | 예금 상속과 구분 |
| 예금 상속 | deposit-inheritance | 채무 상속(debt-inheritance)과 구분 |
| 예금담보대출 | deposit-secured-loan | |
| 세금 우대 예금 | tax-favored-deposit | 비과세종합저축 포함 |
| 개인정보 보호법 | personal-information-protection | 신용정보법과 구분 |
| 전자금융거래법 | electronic-financial-transactions | |
| BIS 자기자본비율 | bis-ratio | |
| 대출모집인 | loan-broker | 법에서는 금융상품판매대리·중개업자 |
| 대출 부대비용 | loan-incidental-costs | 인지세, 담보 설정 비용 등 |
| 가상계좌 | virtual-account | |
| 가지급금 | suspense-payment | 가수금(suspense-receipt)의 반대 |
| 금융거래 비밀보장 | financial-secrecy | 개인정보 보호법과 구분 |
| 의심거래·고액현금거래 보고 | suspicious-transaction-report | STR과 CTR을 한 글에서 다룸 |
| 착오송금 | mistaken-transfer | |
| 보이스피싱 피해구제 | phishing-relief | 법에서는 전기통신금융사기 |
| 대리인 거래 | agent-transaction | |
| 약관 | terms-and-conditions | 고객별 조건을 정하는 약정과 구분 |
| 자기앞수표와 부도 | cashiers-check | 어음의 부도도 함께 다룸 |
| 적수 | accumulated-balance | 날마다의 잔액을 더한 값 |
| 보증부대출 | guaranteed-loan | 보증인(guarantor)과 구분 |
| 소득 확인 | income-verification | |
| 담보 평가 | collateral-valuation | |
| 질권 | pledge | |
| 변제충당 | payment-application | |
| 어음할인과 표지어음 | bill-discount | |
| 사고관리(채권) | loan-incident | 분실·도난 신고(loss-report)와 구분 |
| 추심 위탁 | collection-outsourcing | 맡은 회사를 위임사, 신용정보사라고도 부름 |
| 특수채권과 소각 | written-off-loan | 상각(write-off)과 구분 |
| 연체율 | delinquency-rate | |
| 신용공여 한도 | credit-limit | 고객의 대출 한도와 구분 |
| 민원 처리 | complaint-handling | |
| 분실·도난 신고 | loss-report | 현장에서는 사고신고라고도 부름 |
| 위법계약해지권 | illegal-contract-termination | 청약철회권(withdrawal-right)과 구분 |
| 금융 증명서 발급 | certificate-issuance | |
| 별단예금 | miscellaneous-deposit | 고객이 가입하는 상품이 아님 |
| 환출이자 | interest-refund | |
| 미수이자·미지급이자·선수이자 | accrued-interest | 세 용어를 한 글에서 다룸 |
| 신용정보 조회와 동의 | credit-inquiry-consent | 신용평점(credit-score)과 구분 |
| 전자약정과 전자서명 | electronic-agreement | |
| 유가증권담보대출 | securities-backed-loan | 스탁론 포함 |
| 자동차담보대출 | auto-secured-loan | |
| 중금리대출과 서민금융상품 | mid-rate-loan | 사잇돌대출, 햇살론 포함 |
| 카드론·현금서비스·할부·리스 | card-and-installment-finance | |
| 전세자금대출과 전세권 | jeonse-loan | |
| 약정일·이수일·기산일 | payment-dates | 대출에서 쓰는 날짜를 한 글에서 다룸 |
| 원장과 계정계·정보계 | core-banking-system | |
| 자동이체와 출금동의 | automatic-debit | 법에서는 추심이체 |
| 여신거래 안심차단 | loan-block-service | |
| 다중채무자 | multiple-debtor | |
| 상환유예 | repayment-deferral | 만기 연장(maturity-extension)과 구분 |
| 승인과 전결 | loan-approval | |
| 지급보증과 대지급 | payment-guarantee | 보증인(guarantor), 보증부대출(guaranteed-loan)과 구분 |
| 등기부 | property-register | 글 제목은 "등기부 보는 법" |
| 이체 방식과 이체 한도 | transfer-methods | 타행환, 펌뱅킹, 적요 포함 |
| 스크래핑과 마이데이터 | mydata | 신용정보 조회와 동의(credit-inquiry-consent)와 구분 |
| 책임자 승인과 내부통제 | internal-control | 대출을 결정하는 승인(loan-approval)과 구분 |
| 사업자 확인 | business-verification | |
| 담보신탁 | collateral-trust | 근저당(floating-mortgage)과 구분 |
| 구속성 예금(꺾기) | tied-selling | 예금뿐 아니라 보험 등 다른 상품도 포함 |
| 설명의무와 상품설명서 | duty-to-explain | 적합성·적정성 원칙(suitability)과 구분 |
| 재무제표 | financial-statements | 글 제목은 "재무제표 보는 법" |
| 공증과 공정증서 | notarial-deed | |
| 채무인수 | debt-assumption | 채무 상속(debt-inheritance)과 구분 |
| 예대율과 유동성비율 | loan-to-deposit-ratio | 예대마진(interest-margin)과 구분 |
| 지급준비자산 | reserve-assets | 은행의 지급준비금과 구분 |
| 적기시정조치와 경영실태평가 | prompt-corrective-action | |
| 영업구역과 대출 쏠림 한도 | business-area | 고객별 신용공여 한도(credit-limit)와 구분 |
| 생계비계좌 | living-expense-account | |
| 사해행위 취소 | fraudulent-transfer | 법에서는 채권자취소권 |
| 금융 전산에서 자주 보는 약어 | system-abbreviations | FEP, EAI, MCI, UMS 등을 한 글에서 다룸 |
| 집단대출과 중도금대출 | group-loan | 잔금대출, 이주비대출 포함 |
| 온투업과 연계투자 | linked-investment | 법에서는 온라인투자연계금융업 |
| 개인정보 분리 보관과 파기 | data-retention | 개인정보 보호법(personal-information-protection)과 구분 |

## 확인 방법

테스트와 린트는 없다. 글이나 설정을 고치면 `npm run build`가 성공하는지 보고, 바꾼 페이지와 링크, 검색어를 `npm run preview`로 확인한다. 빌드는 깨진 내부 링크를 잡아 주지 않으므로 링크는 직접 확인한다.
