import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, tap, throwError } from 'rxjs';
import { FraudUserSummary } from '../models/fraud-user-summary.model';

@Injectable({ providedIn: 'root' })
export class FraudService {
  private apiUrl = '/fraud-analysis/flagged';

  constructor(private http: HttpClient) {}

  getFlaggedUsers(): Observable<FraudUserSummary[]> {
    console.log('FraudService: Fetching flagged users from:', this.apiUrl);
    return this.http.get<FraudUserSummary[]>(this.apiUrl).pipe(
      tap(response => {
        console.log('FraudService: Raw response:', JSON.stringify(response, null, 2));
        // Initialize notes if they're undefined
        return response.map(user => ({
          ...user,
          notes: user.notes || ''
        }));
      }),
      catchError(this.handleError)
    );
  }

  updateUserNotes(userId: string, notes: string): Observable<FraudUserSummary> {
    const url = `/fraud-analysis/flag-notes`;
    console.log('FraudService: Updating notes for user:', userId);
    // Using query parameters as shown in the curl command
    return this.http.put<FraudUserSummary>(url, null, {
      params: { userId, notes }
    }).pipe(
      tap(response => console.log('FraudService: Update response:', response)),
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    console.error('API Error:', error);
    if (error.error instanceof ErrorEvent) {
      console.error('Client-side error:', error.error.message);
    } else {
      console.error(
        `Backend returned code ${error.status}, ` +
        `body was:`, error.error);
    }
    return throwError(() => new Error('Something went wrong; please try again later.'));
  }
}