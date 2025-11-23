// User Types
export enum UserType {
  Farmer = 1,
  MachineOwner = 2,
  Worker = 3,
  Admin = 4
}

// Machine Types
export enum MachineType {
  Tractor = 1,
  Harvester = 2,
  Plough = 3,
  Seeder = 4,
  Sprayer = 5,
  Thresher = 6,
  Cultivator = 7,
  Rotavator = 8,
  WaterPump = 9,
  Other = 99
}

// Machine Status
export enum MachineStatus {
  Available = 'Available',
  Booked = 'Booked',
  Maintenance = 'Maintenance'
}

// Verification Status
export enum VerificationStatus {
  Pending = 'Pending',
  Approved = 'Approved',
  Rejected = 'Rejected'
}

// Booking Status
export enum BookingStatus {
  Pending = 1,
  Confirmed = 2,
  InProgress = 3,
  Completed = 4,
  CancelledByFarmer = 5,
  CancelledByOwner = 6,
  CancelledDueToWeather = 7,
  Rejected = 8
}

// Payment Method
export enum PaymentMethod {
  Online = 1,
  CashOnDelivery = 2
}

// Payment Status
export enum PaymentStatus {
  Pending = 1,
  Completed = 2,
  Failed = 3,
  Refunded = 4,
  PartialRefund = 5
}

// Worker Status
export enum WorkerStatus {
  Available = 'Available',
  Busy = 'Busy',
  OnLeave = 'OnLeave'
}

// Helper functions to get display names
export function getMachineTypeName(type: MachineType): string {
  const names: Record<MachineType, string> = {
    [MachineType.Tractor]: 'Tractor',
    [MachineType.Harvester]: 'Harvester',
    [MachineType.Plough]: 'Plough',
    [MachineType.Seeder]: 'Seeder',
    [MachineType.Sprayer]: 'Sprayer',
    [MachineType.Thresher]: 'Thresher',
    [MachineType.Cultivator]: 'Cultivator',
    [MachineType.Rotavator]: 'Rotavator',
    [MachineType.WaterPump]: 'Water Pump',
    [MachineType.Other]: 'Other'
  };
  return names[type] || 'Unknown';
}

export function getUserTypeName(type: UserType): string {
  const names: Record<UserType, string> = {
    [UserType.Farmer]: 'Farmer',
    [UserType.MachineOwner]: 'Machine Owner',
    [UserType.Worker]: 'Worker',
    [UserType.Admin]: 'Admin'
  };
  return names[type] || 'Unknown';
}

export function getBookingStatusName(status: BookingStatus): string {
  const names: Record<BookingStatus, string> = {
    [BookingStatus.Pending]: 'Pending',
    [BookingStatus.Confirmed]: 'Confirmed',
    [BookingStatus.InProgress]: 'In Progress',
    [BookingStatus.Completed]: 'Completed',
    [BookingStatus.CancelledByFarmer]: 'Cancelled by Farmer',
    [BookingStatus.CancelledByOwner]: 'Cancelled by Owner',
    [BookingStatus.CancelledDueToWeather]: 'Cancelled (Weather)',
    [BookingStatus.Rejected]: 'Rejected'
  };
  return names[status] || 'Unknown';
}
