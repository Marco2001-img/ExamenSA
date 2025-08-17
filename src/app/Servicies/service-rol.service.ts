import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Roles } from '../Entidades/Roles';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ServiceRolService {

  constructor(private http : HttpClient) { }
  url = 'http://localhost:8000/api/Roles';

  listarRoles(){
    return this.http.get<Roles[]>(this.url + "/listar");
  }

  guardarRoles(roles : Roles){
    return this.http.post<String>(this.url + "/guardar", roles, {responseType: "text" as "json"});
  }

  editarRoles(roles : Roles){
    return this.http.put<String>(this.url+"/editar", roles, {responseType : "text" as "json"});
  }

  buscarRoles(idRoles : number): Observable<Roles>{
    return this.http.get<Roles>(`${this.url}/buscar/${idRoles}`);
  }

  eliminarRoles(idRoles : number):Observable<String>{
    return this.http.delete(`${this.url}/eliminar/${idRoles}`,{responseType:"text"});
  }

  buscarPorPrivilegio(privilegio: string) {
    return this.http.get<Roles>(`${this.url}/buscarPorPrivilegio/${privilegio}`);
  }

}
