export interface Currency {
  code: string;
  name: string;
  symbol: string;
  denominations: number[];
}

export interface DenominationBreakdown {
  denomination: number;
  count: number;
  displayName: string;
}

export interface Transaction {
  id: string;
  transactionDate: string;
  currencyCode: string;
  amountOwed: number;
  amountPaid: number;
  changeDue: number;
  changeBreakdown: DenominationBreakdown[];
}

export interface ChangeRequest {
  currencyCode: string;
  amountOwed: number;
  amountPaid: number;
}

export interface ChangeResponse {
  changeDue: number;
  breakdown: DenominationBreakdown[];
  transactionId: string;
  error?: string;
}
