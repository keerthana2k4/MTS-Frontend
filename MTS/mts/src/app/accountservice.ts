import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Account } from './account';
import { ErrorResponse } from './error-response';
import { Observable } from 'rxjs/internal/Observable';
import { catchError } from 'rxjs/internal/operators/catchError';
import { throwError } from 'rxjs/internal/observable/throwError';
import { Transferrequest } from './transferrequest';

@Injectable({
  providedIn: 'root',
})
export class Accountservice {
  EMPURI = 'http://localhost:8080/api/v1/account';

  constructor(private http: HttpClient) {}

  getDetails(id: number) {
    const url = `${this.EMPURI}/${id}`;
    return this.http.get<any>(url);
  }


  
getBalance(id: number): Observable<number> {
    const url = `${this.EMPURI}/balance/${id}`;
    return this.http.get<number>(url).pipe(
      catchError((err: HttpErrorResponse) => {
        const backendError: ErrorResponse =
          (err?.error as ErrorResponse) ?? { errorCode: 'GEN-500', message: 'An unknown error occurred.' };
        return throwError(() => backendError);
      })
    );
  }

  transferMoney(transferRequest: Transferrequest): Observable<any> {
    const url = `${this.EMPURI}/transfer`;

    // Assuming the backend API expects a POST request for a transfer.
    return this.http.post<any>(url, transferRequest).pipe(
      catchError((err: HttpErrorResponse) => {
        const backendError: ErrorResponse =
          (err?.error as ErrorResponse) ?? { errorCode: 'GEN-500', message: 'An unknown error occurred.' };
        return throwError(() => backendError);
      })
    );
  }
}