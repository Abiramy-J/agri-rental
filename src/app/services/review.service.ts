import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Review, ReviewCreate, ReviewUpdate } from '../models';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  private readonly apiUrl = `${environment.apiUrl}/review`;

  constructor(private http: HttpClient) {}

  /**
   * Get review by ID
   */
  getById(id: string): Observable<Review> {
    return this.http.get<Review>(`${this.apiUrl}/${id}`);
  }

  /**
   * Get review by booking ID
   */
  getByBooking(bookingId: string): Observable<Review> {
    return this.http.get<Review>(`${this.apiUrl}/booking/${bookingId}`);
  }

  /**
   * Get reviews for a machine
   */
  getByMachine(machineId: string): Observable<Review[]> {
    return this.http.get<Review[]>(`${this.apiUrl}/machine/${machineId}`);
  }

  /**
   * Get reviews for a worker
   */
  getByWorker(workerId: string): Observable<Review[]> {
    return this.http.get<Review[]>(`${this.apiUrl}/worker/${workerId}`);
  }

  /**
   * Create review
   */
  create(review: ReviewCreate): Observable<Review> {
    return this.http.post<Review>(this.apiUrl, review);
  }

  /**
   * Update review
   */
  update(id: string, review: ReviewUpdate): Observable<Review> {
    return this.http.put<Review>(`${this.apiUrl}/${id}`, review);
  }

  /**
   * Delete review
   */
  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  /**
   * Add owner response to review
   */
  addOwnerResponse(id: string, response: string): Observable<Review> {
    return this.http.patch<Review>(`${this.apiUrl}/${id}/owner-response`, JSON.stringify(response), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
