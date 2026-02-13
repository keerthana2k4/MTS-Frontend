import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Transferrequest } from './transferrequest';
import { Transferresponse } from './transferresponse';
import { Observable } from 'rxjs/internal/Observable';
import { ErrorResponse } from './error-response';
import { Transactionlog } from './transactionlog';
 
@Injectable({
  providedIn: 'root',
})
export class Transferservice {
 
  URI = 'http://localhost:8080/api/v1/transfers';
 
  constructor(private http : HttpClient){}
 
  transfer(transferreq: Transferrequest): Observable<Transferresponse | ErrorResponse> {
    return this.http.post<Transferresponse | ErrorResponse>(this.URI, transferreq);
  }
 
  getTransactions(accountId: number): Observable<Transactionlog[]> {
    return this.http.get<Transactionlog[]>(`${this.URI}/${accountId}/transactions`);
  }
}