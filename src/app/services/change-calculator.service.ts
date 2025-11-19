import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Currency, Transaction, ChangeRequest, ChangeResponse } from '../models/currency.model';

@Injectable({
  providedIn: 'root'
})
export class ChangeCalculatorService {
  private apiUrl = 'https://localhost:7295/api/change';

  constructor(private http: HttpClient) { }

  getCurrencies(): Observable<Currency[]> {
    return this.http.get<Currency[]>(`${this.apiUrl}/currencies`);
  }

  calculateChange(request: ChangeRequest): Observable<ChangeResponse> {
    return this.http.post<ChangeResponse>(`${this.apiUrl}/calculate`, request);
  }

  getTransactions(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(`${this.apiUrl}/transactions`);
  }

  getTransaction(id: string): Observable<Transaction> {
    return this.http.get<Transaction>(`${this.apiUrl}/transactions/${id}`);
  }
}
