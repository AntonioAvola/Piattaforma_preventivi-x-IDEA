import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ServizioService {

  private apiUrl = 'http://localhost:3000/api/';

  constructor(private httpClient : HttpClient) { }

  addServizioToPreventivo( servizio: {
    servizio_id: number,
    preventivo_id: number,
    HH_Uomo: number,
   }): Observable<any> {
    const url = `${this.apiUrl}addServizioToPreventivo`;  
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    return this.httpClient.post(url, servizio, { headers })
      .pipe(
        catchError(error => {
          console.error('Errore durante l\'aggiunta del servizio al preventivo:', error);
          throw error;
        })
      );
  }

  getServiziDaCategoria(idCategoria: number): Observable<any[]> {
    const url = `${this.apiUrl}/getServizioDaCategoria/${idCategoria}`;

    return this.httpClient.get<any[]>(url)
      .pipe(
        catchError(error => {
          console.error('Errore durante il recupero dei servizi dalla categoria:', error);
          throw error;
        })
      );
  }

  createServizio(Servizio: any){
    const url = `${this.apiUrl}/createServizio`;
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    return this.httpClient.post(url, Servizio, { headers })
      .pipe(
        catchError(error => {
          console.error('Errore durante la creazione del servizio:', error);
          throw error;
        })
      );
  }

  deleteServizioDaPrevetivo(preventivo_id: number, servizio_id: number): Observable<any> {
    const url = `${this.apiUrl}/deleteServizioDaPreventivo`;
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const body = { preventivo_id, servizio_id };

    return this.httpClient.delete(url, { headers, body })
      .pipe(
        catchError(error => {
          console.error('Errore durante l\'eliminazione del servizio:', error);
          throw error;
        })
      );
  }


  updateServizio(idServizio : string, servizio: any): Observable<any> {
    const url = `${this.apiUrl}/updateServizio/${idServizio}`;
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    return this.httpClient.put(url, servizio, { headers })
      .pipe(
        catchError(error => {
          console.error('Errore durante l\'aggiornamento del servizio:', error);
          throw error;
        })
      );
  }

  eliminaServizio(idServizio: string): Observable<any> {
    const url = `${this.apiUrl}/deleteServizio/${idServizio}`;

    return this.httpClient.delete(url)
      .pipe(
        catchError(error => {
          console.error('Errore durante l\'eliminazione del servizio:', error);
          throw error;
        })
      );
  }

  updateConsuntivoOre(preventivo_id: number, servizio_id: number, consuntivo_ore: number): Observable<any> {
    const url = `${this.apiUrl}/updateConsuntivoOre`;
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const payload = { preventivo_id, servizio_id, consuntivo_ore };

    return this.httpClient.put(url, payload, { headers })
      .pipe(
        catchError(error => {
          console.error('Errore durante l\'aggiornamento del consuntivo ore:', error);
          throw error;
        })
      );
  }

}
