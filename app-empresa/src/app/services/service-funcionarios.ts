import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TipoFuncionarios } from '../models/tipo-funcionarios';
import { TipoDepartamentos } from '../models/tipo-departamentos';

@Injectable({
  providedIn: 'root',
})

export class ServiceFuncionarios {

  private readonly urlBase: string = 'http://localhost:3000/funcionarios/'

  constructor(
    private http: HttpClient
  ) {}  

  getListaFuncionarios(): Observable<TipoFuncionarios[]>{
    return this.http.get<TipoFuncionarios[]>(this.urlBase)
  }

  getListaFuncionariosPorId(id: string): Observable<TipoFuncionarios[]>{
    return this.http.get<TipoFuncionarios[]>(this.urlBase + id)
  }

  deleteFuncionario(id: string): Observable<TipoFuncionarios>{
    return this.http.delete<TipoFuncionarios>(this.urlBase + id,{
      headers: {
        'Content-Type': 'json-application'
      }
    })
  }

  postCriarFuncionario (novoItem: TipoFuncionarios): Observable<TipoFuncionarios>{
    return this.http.post<TipoFuncionarios>(this.urlBase, novoItem, {
      headers: {
        'Content-Type': 'json-application'
      }
    })
  }

  putAtualizarFuncionario(id: string, funcionario: TipoFuncionarios): Observable<TipoFuncionarios>{
    return this.http.put<TipoFuncionarios>(`${this.urlBase}${id}`, funcionario);
  }

}
