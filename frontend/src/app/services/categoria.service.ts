import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {


  private apiUrl = 'http://localhost:3000/api/';


  constructor(private http : HttpClient) { }


  getCategorie() : Observable<any[]>{
    return this.http.get<any[]>(this.apiUrl + "allCategories");
  }

  creaCategoria(nome_categoria: string, descrizione_categoria: string) : Observable<any> {
    return this.http.post<any>(this.apiUrl + 'createCategory', { nome_categoria, descrizione_categoria });
  }

  
}
