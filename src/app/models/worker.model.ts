import { MachineType, WorkerStatus, VerificationStatus } from './enums';

// Worker DTO - matches backend WorkerDto
export interface Worker {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  description?: string;
  yearsOfExperience: number;
  hourlyRate: number;
  dailyRate?: number;
  machineSkills: MachineType[];
  status: WorkerStatus;
  verificationStatus: VerificationStatus;
  location: string;
  district: string;
  city?: string;
  idProofUrl?: string;
  certificateUrl?: string;
  averageRating: number;
  totalReviews: number;
  totalJobsCompleted: number;
  createdAt: Date;
}

// Worker Availability
export interface WorkerAvailability {
  id: string;
  workerId: string;
  date: Date;
  isAvailable: boolean;
  startTime?: string;
  endTime?: string;
}

// Create Worker DTO - matches backend WorkerCreateDto
export interface WorkerCreate {
  userId: string;
  description?: string;
  yearsOfExperience: number;
  hourlyRate: number;
  dailyRate?: number;
  machineSkills: MachineType[];
  location: string;
  district: string;
  city?: string;
  idProofUrl?: string;
  certificateUrl?: string;
}

// Update Worker DTO
export interface WorkerUpdate {
  description?: string;
  yearsOfExperience?: number;
  hourlyRate?: number;
  dailyRate?: number;
  machineSkills?: MachineType[];
  location?: string;
  district?: string;
  city?: string;
  idProofUrl?: string;
  certificateUrl?: string;
}

// Worker Search Request
export interface WorkerSearchRequest {
  district?: string;
  city?: string;
  skill?: MachineType;
  maxHourlyRate?: number;
  minExperience?: number;
  minRating?: number;
  availableOn?: Date;
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortDescending?: boolean;
}
