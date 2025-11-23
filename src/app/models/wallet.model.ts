// Wallet DTO - matches backend WalletDto
export interface Wallet {
  id: string;
  userId: string;
  balance: number;
  totalEarnings: number;
  totalWithdrawals: number;
  pendingBalance: number;
  bankName?: string;
  accountNumber?: string;
  accountHolderName?: string;
  branchCode?: string;
  createdAt: Date;
}

// Wallet Transaction DTO
export interface WalletTransaction {
  id: string;
  walletId: string;
  transactionType: string;
  amount: number;
  balanceAfter: number;
  description?: string;
  referenceId?: string;
  createdAt: Date;
}

// Bank Details DTO - matches backend BankDetailsDto
export interface BankDetails {
  bankName: string;
  accountNumber: string;
  accountHolderName: string;
  branchCode?: string;
}
