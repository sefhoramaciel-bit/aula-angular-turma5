import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Departamento } from '../models/departamento';

@Injectable({ providedIn: 'root' })
export class DepartamentoService {
  private readonly url = 'http://localhost:3000/departamentos';
  constructor(private http: HttpClient) {}

  getAll(): Observable<Departamento[]> {
    return this.http.get<Departamento[]>(this.url).pipe(catchError(this.handleError));
  }
  getById(id: string): Observable<Departamento> {
    return this.http.get<Departamento>(`${this.url}/${id}`).pipe(catchError(this.handleError));
  }
  postCreate(dep: Departamento): Observable<Departamento> {
    return this.http.post<Departamento>(this.url, dep).pipe(catchError(this.handleError));
  }
  putUpdate(id: string, dep: Departamento): Observable<Departamento> {
    return this.http.put<Departamento>(`${this.url}/${id}`, dep).pipe(catchError(this.handleError));
  }
  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`).pipe(catchError(this.handleError));
  }
  private handleError(err: any) {
    console.error(err);
    return throwError(() => err);
  }
}
