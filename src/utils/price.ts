// 6000 → '6,000원'
export const formatWon = (amount: number) => `${amount.toLocaleString('ko-KR')}원`;

// 1인당 가격 = (상품 가격 + 배송비) / 인원 — 원 단위 올림
// [추측] 나누어떨어지지 않을 때 올림 처리는 백엔드 확정 금액 기준과 맞춰야 한다
export const calcPerPersonPrice = (productPrice: number, shippingFee: number, people: number) =>
  people > 0 ? Math.ceil((productPrice + shippingFee) / people) : 0;

// '(상품가 57,000원 + 배송비 3,000원) ÷ 10명'
export const formatPriceFormula = (productPrice: number, shippingFee: number, people: number) =>
  `(상품가 ${formatWon(productPrice)} + 배송비 ${formatWon(shippingFee)}) ÷ ${people}명`;
