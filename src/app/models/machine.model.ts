import { MachineType, MachineStatus, VerificationStatus } from './enums';

// Machine DTO - matches backend MachineDto
export interface Machine {
  id: string;
  ownerId: string;
  name: string;
  description?: string;
  machineType: MachineType;
  status: MachineStatus;
  verificationStatus: VerificationStatus;
  hourlyRate: number;
  dailyRate?: number;
  perAcreRate?: number;
  location: string;
  district: string;
  city?: string;
  latitude?: number;
  longitude?: number;
  brand?: string;
  model?: string;
  yearOfManufacture?: number;
  condition?: string;
  hasOperator: boolean;
  operatorChargePerHour?: number;
  primaryImageUrl?: string;
  averageRating: number;
  totalReviews: number;
  createdAt: Date;
}

// Machine Detail DTO - includes related data
export interface MachineDetail extends Machine {
  ownerName: string;
  ownerPhone: string;
  images: MachineImage[];
  availabilities: MachineAvailability[];
  questionAnswers: MachineQuestionAnswer[];
}

// Machine Image
export interface MachineImage {
  id: string;
  machineId: string;
  imageUrl: string;
  isPrimary: boolean;
  displayOrder: number;
}

// Machine Availability
export interface MachineAvailability {
  id: string;
  machineId: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

// Machine Question
export interface MachineQuestion {
  id: string;
  question: string;
  questionType: string;
  isRequired: boolean;
  options?: string[];
  machineTypes?: MachineType[];
}

// Machine Question Answer
export interface MachineQuestionAnswer {
  id: string;
  machineId: string;
  questionId: string;
  question: string;
  answer: string;
}

// Create Machine DTO - matches backend MachineCreateDto
export interface MachineCreate {
  name: string;
  description?: string;
  machineType: MachineType;
  hourlyRate: number;
  dailyRate?: number;
  perAcreRate?: number;
  location: string;
  district: string;
  city?: string;
  latitude?: number;
  longitude?: number;
  brand?: string;
  model?: string;
  yearOfManufacture?: number;
  condition?: string;
  hasOperator: boolean;
  operatorChargePerHour?: number;
  imageUrls?: string[];
  questionAnswers?: { questionId: string; answer: string }[];
}

// Update Machine DTO
export interface MachineUpdate {
  name?: string;
  description?: string;
  hourlyRate?: number;
  dailyRate?: number;
  perAcreRate?: number;
  location?: string;
  district?: string;
  city?: string;
  latitude?: number;
  longitude?: number;
  brand?: string;
  model?: string;
  condition?: string;
  hasOperator?: boolean;
  operatorChargePerHour?: number;
}

// Machine Search Request
export interface MachineSearchRequest {
  searchTerm?: string;
  district?: string;
  city?: string;
  machineType?: MachineType;
  minPrice?: number;
  maxPrice?: number;
  availableFrom?: Date;
  availableTo?: Date;
  hasOperator?: boolean;
  minRating?: number;
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortDescending?: boolean;
}
