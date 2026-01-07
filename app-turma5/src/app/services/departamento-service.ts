import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Departamento } from '../models/tipo-departamento';

@Injectable({
  providedIn: 'root',
})
export class DepartamentoService {

  private api = inject(HttpClient)
  private readonly url: string = 'http://localhost:3000/departamento/'

  getDepartamentos(): Observable<Departamento[]>{
    return this.api.get<Departamento[]>(this.url)
  }

  getDepartamentoPorId(id: string): Observable<Departamento[]>{
    return this.api.get<Departamento[]>(this.url + id)
  }

  postCriarDepartamento (novoItem: Departamento): Observable<Departamento>{
    return this.api.post<Departamento>(this.url, novoItem, {
      headers: {
        'Content-Type': 'json-application'
      }
    })
  }

}
