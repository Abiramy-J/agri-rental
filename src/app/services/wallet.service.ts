import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Wallet, WalletTransaction, BankDetails } from '../models';

@Injectable({
  providedIn: 'root'
})
export class WalletService {
  private readonly apiUrl = `${environment.apiUrl}/wallet`;

  constructor(private http: HttpClient) {}

  /**
   * Get wallet by user ID
   */
  getByUser(userId: string): Observable<Wallet> {
    return this.http.get<Wallet>(`${this.apiUrl}/user/${userId}`);
  }

  /**
   * Get wallet balance
   */
  getBalance(userId: string): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/balance/${userId}`);
  }

  /**
   * Get wallet transactions
   */
  getTransactions(userId: string, fromDate?: Date, toDate?: Date): Observable<WalletTransaction[]> {
    let params = new HttpParams();
    if (fromDate) params = params.set('fromDate', fromDate.toISOString());
    if (toDate) params = params.set('toDate', toDate.toISOString());
    return this.http.get<WalletTransaction[]>(`${this.apiUrl}/transactions/${userId}`, { params });
  }

  /**
   * Create wallet for user
   */
  create(userId: string): Observable<Wallet> {
    return this.http.post<Wallet>(`${this.apiUrl}/user/${userId}`, {});
  }

  /**
   * Request withdrawal
   */
  withdraw(userId: string, amount: number): Observable<WalletTransaction> {
    return this.http.post<WalletTransaction>(`${this.apiUrl}/withdraw/${userId}?amount=${amount}`, {});
  }

  /**
   * Update bank details
   */
  updateBankDetails(userId: string, bankDetails: BankDetails): Observable<Wallet> {
    return this.http.put<Wallet>(`${this.apiUrl}/bank-details/${userId}`, bankDetails);
  }
}
