import { Injectable } from '@angular/core';
import { CursoCadastroRequest, CursoEditarRequest, CursoResponse as CursoResponse } from '../models/curso.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CursoService {
  private baseUrl: string = "https://api.franciscosensaulas.com";

  // Contructor é uma função que serve para instanciar um objeto daquela classe 
  // httpClient é a classe que utilizamos para fazer requests
  constructor(private httpClient: HttpClient) { }

  // função sera chamada pela "tela", que sera responsavel por comunicar com a api cadastrando um curso
  cadastrar(curso: CursoCadastroRequest): Observable<void> {
    // url que faremos a request
    const url = this.baseUrl + "/api/v1/escola/cursos";
    // Fazemos uma request de Post enviando os dados do curso que foi preenchido na tela
    return this.httpClient.post<void>(url, curso);
  }
  listar(): Observable<CursoResponse[]> {
    const url = this.baseUrl + "/api/v1/escola/cursos";
    return this.httpClient.get<CursoResponse[]>(url);
  }
  apagar(id: number): Observable<void> {
    const url = this.baseUrl + "/api/v1/escola/cursos/" + id;
    return this.httpClient.delete<void>(url);
  }
  obterPorId(id: number): Observable<CursoResponse> {
    const url = this.baseUrl + "/api/v1/escola/cursos/" + id;
    return this.httpClient.get<CursoResponse>(url);
  }
  editar(id: number, curso: CursoEditarRequest): Observable<void> {
    const url = this.baseUrl + "/api/v1/escola/cursos/" + id;
    return this.httpClient.put<void>(url, curso)
  }
}