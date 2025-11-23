// Review DTO - matches backend ReviewDto
export interface Review {
  id: string;
  bookingId: string;
  reviewerId: string;
  reviewerName: string;
  machineId?: string;
  machineName?: string;
  workerId?: string;
  workerName?: string;
  machineRating: number;
  workerRating?: number;
  ownerRating?: number;
  machineReviewText?: string;
  workerReviewText?: string;
  ownerReviewText?: string;
  ownerResponse?: string;
  ownerResponseDate?: Date;
  createdAt: Date;
}

// Create Review DTO - matches backend ReviewCreateDto
export interface ReviewCreate {
  bookingId: string;
  reviewerId: string;
  machineRating: number;
  workerRating?: number;
  ownerRating?: number;
  machineReviewText?: string;
  workerReviewText?: string;
  ownerReviewText?: string;
}

// Update Review DTO
export interface ReviewUpdate {
  machineRating?: number;
  workerRating?: number;
  ownerRating?: number;
  machineReviewText?: string;
  workerReviewText?: string;
  ownerReviewText?: string;
}
