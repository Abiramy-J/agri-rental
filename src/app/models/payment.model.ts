import { PaymentMethod, PaymentStatus } from './enums';

// Payment DTO - matches backend PaymentDto
export interface Payment {
  id: string;
  bookingId: string;
  payerId: string;
  payerName: string;
  payeeId: string;
  payeeName: string;
  amount: number;
  commissionAmount: number;
  netAmountToOwner: number;
  paymentMethod: PaymentMethod;
  status: PaymentStatus;
  transactionId?: string;
  paymentGateway?: string;
  gatewayTransactionId?: string;
  paymentIntentId?: string;
  refundAmount?: number;
  refundReason?: string;
  refundedAt?: Date;
  paidAt?: Date;
  createdAt: Date;
}

// Create Payment DTO - matches backend PaymentCreateDto
export interface PaymentCreate {
  bookingId: string;
  payerId: string;
  payeeId: string;
  amount: number;
  commissionAmount: number;
  paymentMethod: PaymentMethod;
}

// Payment Intent Response
export interface PaymentIntentResponse {
  paymentIntentId: string;
  clientSecret?: string;
}
