export type PetState = 'excellent' | 'good' | 'neutral' | 'needs_attention' | 'needs_action';

export interface Transaction {
  id: string;
  amount: number;
  category: string;
  merchant: string;
  timestamp: number;
  isSocialObligation: boolean;
}

export interface FinancialHealthScore {
  score: number; // 0.0 - 1.0 (internal)
  narrative: string;
  petState: PetState;
}

// Mock initial data
export const mockTransactions: Transaction[] = [
  { id: '1', amount: -65000, category: 'Trà Sữa', merchant: 'Phê La', timestamp: Date.now() - 1000 * 60 * 60 * 2, isSocialObligation: false },
  { id: '2', amount: -1500000, category: 'Nghĩa vụ XH', merchant: 'Biếu Bố Mẹ', timestamp: Date.now() - 1000 * 60 * 60 * 24 * 2, isSocialObligation: true },
  { id: '3', amount: 15000000, category: 'Lương', merchant: 'Công ty', timestamp: Date.now() - 1000 * 60 * 60 * 24 * 5, isSocialObligation: false },
  { id: '4', amount: -250000, category: 'Ăn uống', merchant: 'GrabFood', timestamp: Date.now() - 1000 * 60 * 60 * 12, isSocialObligation: false },
  { id: '5', amount: -120000, category: 'Mua sắm', merchant: 'Shopee', timestamp: Date.now() - 1000 * 60 * 60 * 24 * 1, isSocialObligation: false }
];

export const getFinancialHealthScore = (): FinancialHealthScore => {
  // Logic mock based on ADR-B3 & ADR-FINAL-05
  return {
    score: 0.75,
    narrative: "Tuần này bạn có vẻ đang cân bằng ngân sách khá ổn. Các khoản chi cho ăn uống đã giảm 15% so với tuần trước. Tiếp tục phát huy nhé!",
    petState: 'good'
  };
};
