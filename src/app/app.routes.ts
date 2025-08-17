import { Routes } from '@angular/router';
import { RolesListarComponent } from './Componentes/Roles/roles-listar/roles-listar.component';
import { RolesGuardarComponent } from './Componentes/Roles/roles-guardar/roles-guardar.component';
import { RolesEditarComponent } from './Componentes/Roles/roles-editar/roles-editar.component';
import { UsuariosListarComponent } from './Componentes/Usuarios/usuarios-listar/usuarios-listar.component';
import { UsuariosGuardarComponent } from './Componentes/Usuarios/usuarios-guardar/usuarios-guardar.component';
import { UsuariosEditarComponent } from './Componentes/Usuarios/usuarios-editar/usuarios-editar.component';

export const routes: Routes = [
  //ROLES
  {path: 'listarRoles', component: RolesListarComponent},
  {path:'guardadoRoles', component: RolesGuardarComponent},
  {path: 'editarRoles/:idRol', component: RolesEditarComponent},
  //Uusuarios
  {path: 'listarUsuarios', component: UsuariosListarComponent},
  {path:'guardarUsuarios', component: UsuariosGuardarComponent},
  {path: 'editarUsuarios/:idUsuario', component: UsuariosEditarComponent}
];
