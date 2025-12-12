import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TenderService {

  private apiUrlTenders = "http://localhost:5000/tenders";

  constructor(private http: HttpClient) {}

  getTenders(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrlTenders);
  }
}
