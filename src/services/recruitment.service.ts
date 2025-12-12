import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RecruitmentService {

  private apiUrlRecruitments = "http://localhost:5000/circulars";

  constructor(private http: HttpClient) {}

  getRecruitments(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrlRecruitments);
  }
}