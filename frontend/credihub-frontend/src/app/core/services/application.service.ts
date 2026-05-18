import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CreditApplication,
  CreateApplicationRequest,
  ChangeStatusRequest,
  PageResponse,
} from '../models/application.model';

@Injectable({ providedIn: 'root' })
export class ApplicationService {

  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/api/v1/applications`;

  create(data: CreateApplicationRequest): Observable<CreditApplication> {
    return this.http.post<CreditApplication>(this.base, data);
  }

  findAll(status?: string, page = 0, size = 10): Observable<PageResponse<CreditApplication>> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'createdAt,desc');

    if (status && status !== 'ALL') {
      params = params.set('status', status);
    }

    return this.http.get<PageResponse<CreditApplication>>(this.base, { params });
  }

  findById(id: number): Observable<CreditApplication> {
    return this.http.get<CreditApplication>(`${this.base}/${id}`);
  }

  changeStatus(id: number, data: ChangeStatusRequest): Observable<CreditApplication> {
    return this.http.patch<CreditApplication>(`${this.base}/${id}/status`, data);
  }
}
