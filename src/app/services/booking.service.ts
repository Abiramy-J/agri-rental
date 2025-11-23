import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  Booking,
  BookingDetail,
  BookingCreate,
  BookingPriceCalculation,
  PriceCalculationResult,
  BookingStatus
} from '../models';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private readonly apiUrl = `${environment.apiUrl}/booking`;

  constructor(private http: HttpClient) {}

  /**
   * Get booking by ID
   */
  getById(id: string): Observable<Booking> {
    return this.http.get<Booking>(`${this.apiUrl}/${id}`);
  }

  /**
   * Get booking details with related data
   */
  getDetails(id: string): Observable<BookingDetail> {
    return this.http.get<BookingDetail>(`${this.apiUrl}/${id}/details`);
  }

  /**
   * Get bookings by farmer
   */
  getByFarmer(farmerId: string): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.apiUrl}/farmer/${farmerId}`);
  }

  /**
   * Get bookings by machine owner
   */
  getByOwner(ownerId: string): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.apiUrl}/owner/${ownerId}`);
  }

  /**
   * Get bookings by machine
   */
  getByMachine(machineId: string): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.apiUrl}/machine/${machineId}`);
  }

  /**
   * Get bookings by status
   */
  getByStatus(status: BookingStatus): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.apiUrl}/status/${status}`);
  }

  /**
   * Create new booking
   */
  create(booking: BookingCreate): Observable<Booking> {
    return this.http.post<Booking>(this.apiUrl, booking);
  }

  /**
   * Calculate booking price
   */
  calculatePrice(data: BookingPriceCalculation): Observable<PriceCalculationResult> {
    return this.http.post<PriceCalculationResult>(`${this.apiUrl}/calculate-price`, data);
  }

  /**
   * Check machine availability
   */
  checkAvailability(machineId: string, startDate: Date, endDate: Date): Observable<boolean> {
    const params = new HttpParams()
      .set('machineId', machineId)
      .set('startDate', startDate.toISOString())
      .set('endDate', endDate.toISOString());
    return this.http.get<boolean>(`${this.apiUrl}/check-availability`, { params });
  }

  /**
   * Confirm booking (owner)
   */
  confirm(id: string): Observable<Booking> {
    return this.http.patch<Booking>(`${this.apiUrl}/${id}/confirm`, {});
  }

  /**
   * Reject booking (owner)
   */
  reject(id: string, reason: string): Observable<Booking> {
    return this.http.patch<Booking>(`${this.apiUrl}/${id}/reject?reason=${encodeURIComponent(reason)}`, {});
  }

  /**
   * Cancel booking
   */
  cancel(id: string, reason: string, isWeatherCancellation: boolean = false): Observable<Booking> {
    const params = new HttpParams()
      .set('reason', reason)
      .set('isWeatherCancellation', isWeatherCancellation.toString());
    return this.http.patch<Booking>(`${this.apiUrl}/${id}/cancel`, {}, { params });
  }

  /**
   * Start booking (mark as in progress)
   */
  start(id: string): Observable<Booking> {
    return this.http.patch<Booking>(`${this.apiUrl}/${id}/start`, {});
  }

  /**
   * Complete booking
   */
  complete(id: string): Observable<Booking> {
    return this.http.patch<Booking>(`${this.apiUrl}/${id}/complete`, {});
  }
}
