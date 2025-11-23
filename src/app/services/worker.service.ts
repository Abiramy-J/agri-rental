import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  Worker,
  WorkerCreate,
  WorkerUpdate,
  WorkerSearchRequest,
  WorkerAvailability,
  VerificationStatus
} from '../models';

@Injectable({
  providedIn: 'root'
})
export class WorkerService {
  private readonly apiUrl = `${environment.apiUrl}/worker`;

  constructor(private http: HttpClient) {}

  /**
   * Get all workers
   */
  getAll(): Observable<Worker[]> {
    return this.http.get<Worker[]>(this.apiUrl);
  }

  /**
   * Get worker by ID
   */
  getById(id: string): Observable<Worker> {
    return this.http.get<Worker>(`${this.apiUrl}/${id}`);
  }

  /**
   * Get worker by user ID
   */
  getByUserId(userId: string): Observable<Worker> {
    return this.http.get<Worker>(`${this.apiUrl}/user/${userId}`);
  }

  /**
   * Search workers with filters
   */
  search(request: WorkerSearchRequest): Observable<Worker[]> {
    let params = new HttpParams();

    if (request.district) params = params.set('district', request.district);
    if (request.city) params = params.set('city', request.city);
    if (request.skill !== undefined) params = params.set('skill', request.skill.toString());
    if (request.maxHourlyRate !== undefined) params = params.set('maxHourlyRate', request.maxHourlyRate.toString());
    if (request.minExperience !== undefined) params = params.set('minExperience', request.minExperience.toString());
    if (request.minRating !== undefined) params = params.set('minRating', request.minRating.toString());
    if (request.availableOn) params = params.set('availableOn', request.availableOn.toISOString());
    if (request.page !== undefined) params = params.set('page', request.page.toString());
    if (request.pageSize !== undefined) params = params.set('pageSize', request.pageSize.toString());
    if (request.sortBy) params = params.set('sortBy', request.sortBy);
    if (request.sortDescending !== undefined) params = params.set('sortDescending', request.sortDescending.toString());

    return this.http.get<Worker[]>(`${this.apiUrl}/search`, { params });
  }

  /**
   * Get available workers for a date
   */
  getAvailable(date: Date, district?: string): Observable<Worker[]> {
    let params = new HttpParams().set('date', date.toISOString());
    if (district) params = params.set('district', district);
    return this.http.get<Worker[]>(`${this.apiUrl}/available`, { params });
  }

  /**
   * Create worker profile
   */
  create(worker: WorkerCreate): Observable<Worker> {
    return this.http.post<Worker>(this.apiUrl, worker);
  }

  /**
   * Update worker
   */
  update(id: string, worker: WorkerUpdate): Observable<Worker> {
    return this.http.put<Worker>(`${this.apiUrl}/${id}`, worker);
  }

  /**
   * Delete worker
   */
  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  /**
   * Verify worker (admin)
   */
  verify(id: string, status: VerificationStatus): Observable<Worker> {
    return this.http.patch<Worker>(`${this.apiUrl}/${id}/verify?status=${status}`, {});
  }

  /**
   * Update worker availability
   */
  updateAvailability(id: string, availabilities: WorkerAvailability[]): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}/availability`, availabilities);
  }
}
