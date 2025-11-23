import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  Machine,
  MachineDetail,
  MachineCreate,
  MachineUpdate,
  MachineSearchRequest,
  MachineQuestion,
  MachineAvailability,
  MachineType,
  VerificationStatus
} from '../models';

@Injectable({
  providedIn: 'root'
})
export class MachineService {
  private readonly apiUrl = `${environment.apiUrl}/machine`;

  constructor(private http: HttpClient) {}

  /**
   * Get all machines
   */
  getAll(): Observable<Machine[]> {
    return this.http.get<Machine[]>(this.apiUrl);
  }

  /**
   * Get machine by ID
   */
  getById(id: string): Observable<Machine> {
    return this.http.get<Machine>(`${this.apiUrl}/${id}`);
  }

  /**
   * Get machine details with related data
   */
  getDetails(id: string): Observable<MachineDetail> {
    return this.http.get<MachineDetail>(`${this.apiUrl}/${id}/details`);
  }

  /**
   * Get machines by owner
   */
  getByOwner(ownerId: string): Observable<Machine[]> {
    return this.http.get<Machine[]>(`${this.apiUrl}/owner/${ownerId}`);
  }

  /**
   * Search machines with filters
   */
  search(request: MachineSearchRequest): Observable<Machine[]> {
    let params = new HttpParams();

    if (request.searchTerm) params = params.set('searchTerm', request.searchTerm);
    if (request.district) params = params.set('district', request.district);
    if (request.city) params = params.set('city', request.city);
    if (request.machineType !== undefined) params = params.set('machineType', request.machineType.toString());
    if (request.minPrice !== undefined) params = params.set('minPrice', request.minPrice.toString());
    if (request.maxPrice !== undefined) params = params.set('maxPrice', request.maxPrice.toString());
    if (request.availableFrom) params = params.set('availableFrom', request.availableFrom.toISOString());
    if (request.availableTo) params = params.set('availableTo', request.availableTo.toISOString());
    if (request.hasOperator !== undefined) params = params.set('hasOperator', request.hasOperator.toString());
    if (request.minRating !== undefined) params = params.set('minRating', request.minRating.toString());
    if (request.page !== undefined) params = params.set('page', request.page.toString());
    if (request.pageSize !== undefined) params = params.set('pageSize', request.pageSize.toString());
    if (request.sortBy) params = params.set('sortBy', request.sortBy);
    if (request.sortDescending !== undefined) params = params.set('sortDescending', request.sortDescending.toString());

    return this.http.get<Machine[]>(`${this.apiUrl}/search`, { params });
  }

  /**
   * Get available machines for date range
   */
  getAvailable(startDate: Date, endDate: Date, district?: string, type?: MachineType): Observable<Machine[]> {
    let params = new HttpParams()
      .set('startDate', startDate.toISOString())
      .set('endDate', endDate.toISOString());

    if (district) params = params.set('district', district);
    if (type !== undefined) params = params.set('type', type.toString());

    return this.http.get<Machine[]>(`${this.apiUrl}/available`, { params });
  }

  /**
   * Get machine listing questions
   */
  getQuestions(machineType?: MachineType): Observable<MachineQuestion[]> {
    let params = new HttpParams();
    if (machineType !== undefined) params = params.set('type', machineType.toString());
    return this.http.get<MachineQuestion[]>(`${this.apiUrl}/questions`, { params });
  }

  /**
   * Create new machine
   */
  create(machine: MachineCreate): Observable<Machine> {
    return this.http.post<Machine>(this.apiUrl, machine);
  }

  /**
   * Update machine
   */
  update(id: string, machine: MachineUpdate): Observable<Machine> {
    return this.http.put<Machine>(`${this.apiUrl}/${id}`, machine);
  }

  /**
   * Delete machine
   */
  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  /**
   * Verify machine (admin)
   */
  verify(id: string, status: VerificationStatus): Observable<Machine> {
    return this.http.patch<Machine>(`${this.apiUrl}/${id}/verify?status=${status}`, {});
  }

  /**
   * Update machine availability
   */
  updateAvailability(id: string, availabilities: MachineAvailability[]): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}/availability`, availabilities);
  }
}
