import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Usuarios } from '../Entidades/Usuarios';

@Injectable({
  providedIn: 'root'
})
export class ServiceUsuarioService {
  private url = 'http://localhost:8000/api/Usuarios'

  constructor(private http : HttpClient) { }

  listarUsuarios(): Observable<Usuarios[]>{
    return this.http.get<Usuarios[]>(this.url);
  }

  buscarUsuarios(id: number): Observable<Usuarios>{
    return this.http.get<Usuarios>(`${this.url}/${id}`);
  }

  guardarUsuarios(usuarios: Usuarios):  Observable<string>{
    return this.http.post<string>(this.url, usuarios, {responseType: 'text' as 'json'});
  }

  editarUsuarios(usuarios: Usuarios): Observable<string>{
    return this.http.put<string>(this.url,usuarios, {responseType: 'text' as 'json'});
  }

  eliminarUsuarios(id: number): Observable<string>{
    return this.http.delete(`${this.url}/${id}`, {responseType: 'text'});
  }

  buscarPorSexo(sexo: string): Observable<Usuarios[]>{
    return this.http.get<Usuarios[]>(`${this.url}/buscarPorSexo/${sexo}`);
  }
}
