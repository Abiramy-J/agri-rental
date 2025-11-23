import { BookingStatus, PaymentMethod } from './enums';

// Booking DTO - matches backend BookingDto
export interface Booking {
  id: string;
  farmerId: string;
  farmerName: string;
  machineId: string;
  machineName: string;
  workerId?: string;
  workerName?: string;
  bookingDate: Date;
  startDate: Date;
  endDate: Date;
  startTime?: string;
  endTime?: string;
  estimatedHours?: number;
  landAreaInAcres?: number;
  serviceLocation: string;
  serviceLocationDetails?: string;
  latitude?: number;
  longitude?: number;
  machineCharge: number;
  workerCharge: number;
  transportCharge: number;
  subTotal: number;
  commissionAmount: number;
  commissionPercentage: number;
  totalAmount: number;
  status: BookingStatus;
  paymentMethod: PaymentMethod;
  includesWorker: boolean;
  cancellationReason?: string;
  isWeatherCancellation: boolean;
  farmerNotes?: string;
  ownerNotes?: string;
  createdAt: Date;
}

// Booking Detail DTO - includes related data
export interface BookingDetail extends Booking {
  machineImageUrl?: string;
  machineOwnerName: string;
  machineOwnerPhone: string;
  farmerPhone: string;
  workerPhone?: string;
}

// Create Booking DTO - matches backend BookingCreateDto
export interface BookingCreate {
  farmerId: string;
  machineId: string;
  workerId?: string;
  startDate: Date;
  endDate: Date;
  startTime?: string;
  endTime?: string;
  estimatedHours?: number;
  landAreaInAcres?: number;
  serviceLocation: string;
  serviceLocationDetails?: string;
  latitude?: number;
  longitude?: number;
  paymentMethod: PaymentMethod;
  includesWorker: boolean;
  farmerNotes?: string;
}

// Booking Price Calculation Request
export interface BookingPriceCalculation {
  machineId: string;
  workerId?: string;
  startDate: Date;
  endDate: Date;
  estimatedHours?: number;
  landAreaInAcres?: number;
}

// Price Calculation Response
export interface PriceCalculationResult {
  machineCharge: number;
  workerCharge: number;
  transportCharge: number;
  subTotal: number;
  commissionAmount: number;
  totalAmount: number;
}
