import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Autor } from '../autor.model';

@Injectable({
  providedIn: 'root'
})
export class AutorService {
  private apiUrl = 'http://localhost:8080/autor'; // Asegúrate que tu backend corra ahí

  constructor(private http: HttpClient) { }

  obtenerAutores(): Observable<Autor[]> {
    return this.http.get<Autor[]>(this.apiUrl);
  }

  eliminarAutor(codigo: string): Observable<string> {
    return this.http.delete(`${this.apiUrl}/codigo/${codigo}`, { responseType: 'text' });
  }

  crearAutor(autor: Autor): Observable<any> {
    return this.http.post(this.apiUrl, autor, { observe: 'response' });
  }

  obtenerAutorPorCodigo(codigo: string): Observable<Autor> {
    return this.http.get<Autor>(`${this.apiUrl}/codigo/${codigo}`);
  }

  actualizarAutor(codigo: string, autor: Autor): Observable<any> {
    return this.http.put(`${this.apiUrl}/codigo/${codigo}`, autor);
  }

}

