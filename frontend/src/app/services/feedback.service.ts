import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Feedback } from '../models/feedback.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class FeedbackService {
  private apiUrl = 'http://localhost:3000/api/feedback';

  constructor(private http: HttpClient) {}

  getAllFeedback(): Observable<Feedback[]> {
    return this.http.get<Feedback[]>(this.apiUrl);
  }

  submitFeedback(text: string): Observable<Feedback> {
  return this.http.post<Feedback>(this.apiUrl, { text });
}

updateFeedbackStatus(
  id: string,
  status: Feedback['status']
): Observable<Feedback> {
  return this.http.patch<Feedback>(
    `${this.apiUrl}/${id}/status`,
    { status }
  );
}
}