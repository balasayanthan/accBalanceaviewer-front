import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface BalanceDto {
  accountName: string;
  amount: number;
}

@Injectable({ providedIn: 'root' })
export class BalanceService {
  private apiUrl = `${environment.apiUrl}/Balances`;

  constructor(private http: HttpClient) {}

  getBalances(month: number, year: number): Observable<BalanceDto[]> {
    return this.http.get<BalanceDto[]>(`${this.apiUrl}?month=${month}&year=${year}`);
  }
}
