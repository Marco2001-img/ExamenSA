import { Roles } from "./Roles";

export class Usuarios {
  idUsurios!: number;
  nombre!: string;
  aPaterno!: string;
  aMaterno!: string;
  sexo!: string;
  correo!: string;
  fechaNacimiento!: string;
  fechaCreacion!: string;
  rolesId !: Roles;
}
