import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CategoriaServiceService {


  private apiUrl = 'http://localhost:3000/api/';

  constructor(private httpClient : HttpClient) { }

  getCategorieServizi() {
    return this.httpClient.get<any[]>(this.apiUrl + "getAllCategorieServizi");
  }

  createCategoriaServizio(nome_categoria_servizio: string, descrizione_categoria_servizio: string) {
    return this.httpClient.post<any>(this.apiUrl + 'createCategoriaServizio', { nome_categoria_servizio, descrizione_categoria_servizio });
  }

  
}
