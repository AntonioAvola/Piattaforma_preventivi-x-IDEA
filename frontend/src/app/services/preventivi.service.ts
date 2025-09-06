import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PreventiviService {

  private apiUrl = 'http://localhost:3000/api/';

  constructor(private http : HttpClient) { }

  getPreventivi() : Observable<any>{
    return this.http.get<any>(this.apiUrl + 'getPreventivi');
  }

  creaPreventivo(nome: string) : Observable<any> {
    return this.http.post<any>(this.apiUrl + 'createPreventivo', { nome_preventivo: nome });
  }

  eliminaPreventivo(id: string) : Observable<any> {
    return this.http.delete<any>(this.apiUrl + 'deletePreventivo/' + id);
  }

  cercaPreventivoDanome(nome_preventivo: string) : Observable<any> {
    return this.http.get<any>(this.apiUrl + 'getPreventivoByNome/' + nome_preventivo);
  }

  getPreventivoById(id: string) : Observable<any> {
    return this.http.get<any>(this.apiUrl + 'getPreventivoById/' + id);
  }

  getProdottiandServizi(preventivo_id: string) : Observable<any> {
    return this.http.get<any>(this.apiUrl + 'getAllProductsAndServicesFromPreventivo/' + preventivo_id);
  }

  updateStatusPreventivo(preventivo_id: string, status: string) : Observable<any> {
    return this.http.put<any>(this.apiUrl + 'aggiornaStatus/',{preventivo_id, status});
  }
}

