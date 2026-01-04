import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Mining {
  private apiUrl = 'https://minera-backend-559508652839.us-central1.run.app/api/v1/production';

  constructor(private http: HttpClient) { }

  // Crear nuevo registro
  createRecord(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  // Listar producción
  getProduction(page: number = 0, size: number = 10): Observable<any> {
    return this.http.get(`${this.apiUrl}?page=${page}&size=${size}&sort=date,desc`);
  }

  // Estadísticas por zona
  getZoneStats(zone: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/stats/zone/${zone}`);
  }

  // Ranking Operadores
  getTopOperators(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/ranking/operators`);
  }
}
