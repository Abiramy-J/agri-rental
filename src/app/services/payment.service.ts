import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Payment, PaymentCreate, PaymentIntentResponse } from '../models';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private readonly apiUrl = `${environment.apiUrl}/payment`;

  constructor(private http: HttpClient) {}

  /**
   * Get payment by ID
   */
  getById(id: string): Observable<Payment> {
    return this.http.get<Payment>(`${this.apiUrl}/${id}`);
  }

  /**
   * Get payment by booking ID
   */
  getByBooking(bookingId: string): Observable<Payment> {
    return this.http.get<Payment>(`${this.apiUrl}/booking/${bookingId}`);
  }

  /**
   * Get payments by payer (farmer)
   */
  getByPayer(payerId: string): Observable<Payment[]> {
    return this.http.get<Payment[]>(`${this.apiUrl}/payer/${payerId}`);
  }

  /**
   * Get payments by payee (owner)
   */
  getByPayee(payeeId: string): Observable<Payment[]> {
    return this.http.get<Payment[]>(`${this.apiUrl}/payee/${payeeId}`);
  }

  /**
   * Create payment
   */
  create(payment: PaymentCreate): Observable<Payment> {
    return this.http.post<Payment>(this.apiUrl, payment);
  }

  /**
   * Create payment intent for online payment
   */
  createIntent(bookingId: string): Observable<PaymentIntentResponse> {
    return this.http.post<PaymentIntentResponse>(`${this.apiUrl}/create-intent/${bookingId}`, {});
  }

  /**
   * Process online payment
   */
  processOnline(bookingId: string, paymentIntentId: string): Observable<Payment> {
    return this.http.post<Payment>(
      `${this.apiUrl}/process-online/${bookingId}?paymentIntentId=${encodeURIComponent(paymentIntentId)}`,
      {}
    );
  }

  /**
   * Confirm cash payment
   */
  confirmCash(bookingId: string): Observable<Payment> {
    return this.http.post<Payment>(`${this.apiUrl}/confirm-cash/${bookingId}`, {});
  }

  /**
   * Request refund
   */
  refund(id: string, amount: number, reason: string): Observable<Payment> {
    const params = new HttpParams()
      .set('amount', amount.toString())
      .set('reason', reason);
    return this.http.post<Payment>(`${this.apiUrl}/${id}/refund`, {}, { params });
  }
}
