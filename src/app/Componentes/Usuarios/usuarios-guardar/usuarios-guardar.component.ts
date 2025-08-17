import { ServiceRolService } from './../../../Servicies/service-rol.service';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServiceUsuarioService } from '../../../ServiciesUser/service-usuario.service';
import { Roles } from '../../../Entidades/Roles';
import { Usuarios } from '../../../Entidades/Usuarios';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-usuarios-guardar',
  imports: [FormsModule,CommonModule],
  templateUrl: './usuarios-guardar.component.html',
  styleUrl: './usuarios-guardar.component.css'
})
export class UsuariosGuardarComponent implements OnInit{
  constructor(private router: Router, private Usuarioservice: ServiceUsuarioService, private RolService: ServiceRolService){}

  roles: Roles[] = [];
  usuarios: Usuarios = new Usuarios();

  ngOnInit(): void {
    this.cargaRoles();
  }

  cargaRoles(){
    this.RolService.listarRoles().subscribe(
      (data) => {
        this.roles = data;
      },
      (error) => {
        console.log(error)
      }
    );
  }


  guardar() {

  const regexLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
  const hoy = new Date();
  const fechaNacimiento = new Date(this.usuarios.fechaNacimiento);
  let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
  const mes = hoy.getMonth() - fechaNacimiento.getMonth();
  const dia = hoy.getDate() - fechaNacimiento.getDate();

  if (mes < 0 || (mes === 0 && dia < 0)) {
    edad--;
  }

  if (!this.usuarios.nombre || !this.usuarios.aPaterno || !this.usuarios.aMaterno) {
    Swal.fire('Error', 'Nombre y apellidos son obligatorios', 'error');
    return;
  }

  if (!regexLetras.test(this.usuarios.nombre) ||
      !regexLetras.test(this.usuarios.aPaterno) ||
      !regexLetras.test(this.usuarios.aMaterno)) {
    Swal.fire('Error', 'Nombre y apellidos solo deben contener letras', 'error');
    return;
  }

  if (!this.usuarios.fechaNacimiento) {
    Swal.fire('Error', 'Fecha de nacimiento es obligatoria', 'error');
    return;
  }

  if (edad < 18) {
    Swal.fire('Error', 'El usuario debe ser mayor de 18 años', 'error');
    return;
  }


  this.Usuarioservice.guardarUsuarios(this.usuarios).subscribe({
    next: (data) => {
      Swal.fire({
        icon: 'success',
        title: 'Guardar',
        text: JSON.stringify(data),
        showConfirmButton: false,
        timer: 2500,
      });
      this.router.navigate(['listarUsuarios']);
    },
    error: (err) => {
      Swal.fire('Error', err.error || 'Error al guardar usuario', 'error');
      console.error(err);
    }
  });
}


}
