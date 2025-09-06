import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProdottiService {

  private apiUrl = 'http://localhost:3000/api/';

  constructor(private http : HttpClient) { }

  getProdotti(id_categoria : string) : Observable<any[]>{
    return this.http.get<any[]>(`${this.apiUrl}productsByCategory/${id_categoria}`);
  }

  addProdottoAlPreventivo(preventivo_id : string, prodotto_id : string, quantita : number, HH_Uomo : number, Consuntivo_ore : number, Consuntivo_Mat : number) : Observable<any>{
    return this.http.post<any>(`${this.apiUrl}addProdottoToPreventivo`, {preventivo_id, prodotto_id, quantita, HH_Uomo, Consuntivo_ore, Consuntivo_Mat});
  }

  addProdottoAllaCategoria(prodotto: any) : Observable<any>{
    return this.http.post<any>(`${this.apiUrl}createProduct`, prodotto);
  }

  eliminaProdotto(id_prodotto: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/deleteProduct/${id_prodotto}`);
  }

  updateMateriale(id_prodotto: string, materiale: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/updateProduct/${id_prodotto}`, materiale);
  }

  deleteProdottoDaPreventivo(preventivo_id: number, prodotto_id: number): Observable<any> {
    const payload = { preventivo_id, prodotto_id };
    return this.http.delete(`${this.apiUrl}deleteProdottoDaPreventivo`, { body: payload })
  }

  updatequantitaProdotto(preventivo_id: number, prodotto_id: number, quantita: number): Observable<any> {
    const payload = { preventivo_id, prodotto_id, quantita };
    console.log("Payload:", payload);
    return this.http.put(`${this.apiUrl}updateProductQuantity`, payload);
  }

  updateConsuntivoMateriale(preventivo_id: number, prodotto_id: number, consuntivo_mat: number): Observable<any> {
    const payload = { preventivo_id, prodotto_id, consuntivo_mat };
    console.log("Payload:", payload);
    return this.http.put(`${this.apiUrl}updateConsuntivoMateriale`, payload);
  }

}
