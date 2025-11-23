import { UserType } from './enums';

// User DTO - matches backend UserDto
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  userType: UserType;
  profileImageUrl?: string;
  preferredLanguage: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  isActive: boolean;
  address?: string;
  district?: string;
  city?: string;
  gramaNiladhariDivision?: string;
  createdAt: Date;
}

// Create User DTO - matches backend UserCreateDto
export interface UserCreate {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  userType: UserType;
  profileImageUrl?: string;
  preferredLanguage?: string;
  address?: string;
  district?: string;
  city?: string;
  gramaNiladhariDivision?: string;
}

// Update User DTO - matches backend UserUpdateDto
export interface UserUpdate {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  profileImageUrl?: string;
  preferredLanguage?: string;
  address?: string;
  district?: string;
  city?: string;
  gramaNiladhariDivision?: string;
}

// Login Request
export interface LoginRequest {
  email: string;
  password: string;
}

// Login Response
export interface LoginResponse {
  token: string;
  user: User;
}

// Auth State
export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}
