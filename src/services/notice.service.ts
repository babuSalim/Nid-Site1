import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NoticeService {

  private apiUrlNotices = "http://localhost:5000/notices";
 

  constructor(private http: HttpClient) {}

  getNotices(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrlNotices);
  }

  addNotice(formData: any) {
  return this.http.post("http://localhost:5000/add-notice", formData);
}

}
