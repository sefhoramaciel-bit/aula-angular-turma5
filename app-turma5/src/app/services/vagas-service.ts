import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { PedidoVaga } from '../models/pedido-vaga';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class VagasService {
  // private http = inject(HttpClient)
  private readonly urlBase: string = 'http://localhost:3000/vagas/'

  constructor(
    private http: HttpClient
  ) {}

  getPedidosVagas(): Observable<PedidoVaga[]>{
    return this.http.get<PedidoVaga[]>(this.urlBase)
  }

  getPedidosVagasPorId(id: string): Observable<PedidoVaga>{
    return this.http.get<PedidoVaga>(this.urlBase + id)
  }

  deletePedidosVagas(id: string): Observable<PedidoVaga>{
    return this.http.delete<PedidoVaga>(this.urlBase + id, {
      headers: {
        'Content-Type': 'json-application'
      }
    })
  }

  postCriarVaga (novoItem: PedidoVaga): Observable<PedidoVaga>{
    return this.http.post<PedidoVaga>(this.urlBase, novoItem, {
      headers: {
        'Content-Type': 'json-application'
      }
    })
  }

  putAtualizarVaga(id: string, vaga: PedidoVaga): Observable<PedidoVaga> {
    return this.http.put<PedidoVaga>(`${this.urlBase}${id}`, vaga);
  }

}



