import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { PedidoVaga } from '../models/pedido-vaga';
import { Observable } from 'rxjs';
import { Gestor } from '../models/tipo-gestor';

@Injectable({
  providedIn: 'root',
})

export class GestorService {

  private http = inject(HttpClient)
  private readonly urlBase: string = 'http://localhost:3000/gestor/'
  
  getGestor(): Observable<Gestor[]>{
    return this.http.get<Gestor[]>(this.urlBase)
  }

  getGestorPorId(id: string): Observable<Gestor>{
  return this.http.get<Gestor>(this.urlBase + id)
  }

  postCriarGestor (novoItem: Gestor): Observable<Gestor>{
    return this.http.post<Gestor>(this.urlBase, novoItem, {
      headers: {
        'Content-Type': 'json-application'
      }
    })
  }
}