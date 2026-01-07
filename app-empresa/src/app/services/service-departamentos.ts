import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TipoDepartamentos } from '../models/tipo-departamentos';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ServiceDepartamentos {

  private readonly urlBase: string = 'http://localhost:3000/departamentos/'

  constructor(
    private http: HttpClient
  ) {}
  
  getListaDepartamentos(): Observable <TipoDepartamentos[]>{
    return this.http.get<TipoDepartamentos[]>(this.urlBase)
  }

  getListaDepartamentosPorId(id: string): Observable <TipoDepartamentos[]>{
    return this.http.get<TipoDepartamentos[]>(this.urlBase + id)
  }

  deleteDepartamento(id: string): Observable<TipoDepartamentos>{
    return this.http.delete<TipoDepartamentos>(this.urlBase + id,{
      headers: {
        'Content-Type': 'json-application'
      }
    })
  }

  postCriarFuncionario (novoItem: TipoDepartamentos): Observable<TipoDepartamentos>{
    return this.http.post<TipoDepartamentos>(this.urlBase, novoItem, {
      headers: {
        'Content-Type': 'json-application'
      }
    })
  }

  putAtualizarFuncionario(id: string, funcionario: TipoDepartamentos): Observable<TipoDepartamentos>{
    return this.http.put<TipoDepartamentos>(`${this.urlBase}${id}`, funcionario);
  }

}
