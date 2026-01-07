import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Funcionario } from '../models/funcionario';

@Injectable({ providedIn: 'root' })
export class FuncionarioService {
  private readonly url = 'http://localhost:3000/funcionarios';
  constructor(private http: HttpClient) {}

  getAll(): Observable<Funcionario[]> {
    return this.http.get<Funcionario[]>(this.url).pipe(catchError(this.handleError));
  }
  getById(id: string): Observable<Funcionario> {
    return this.http.get<Funcionario>(`${this.url}/${id}`).pipe(catchError(this.handleError));
  }
  postCreate(func: Funcionario): Observable<Funcionario> {
    return this.http.post<Funcionario>(this.url, func).pipe(catchError(this.handleError));
  }
  putUpdate(id: string, func: Funcionario): Observable<Funcionario> {
    return this.http.put<Funcionario>(`${this.url}/${id}`, func).pipe(catchError(this.handleError));
  }
  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`).pipe(catchError(this.handleError));
  }
  private handleError(err: any) {
    console.error(err);
    return throwError(() => err);
  }
}
