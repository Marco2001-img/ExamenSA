import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Usuarios } from '../../../Entidades/Usuarios';
import { Roles } from '../../../Entidades/Roles';
import { ActivatedRoute, Router } from '@angular/router';
import { ServiceRolService } from '../../../Servicies/service-rol.service';
import { ServiceUsuarioService } from '../../../ServiciesUser/service-usuario.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-usuarios-editar',
  imports: [FormsModule, CommonModule],
  templateUrl: './usuarios-editar.component.html',
  styleUrl: './usuarios-editar.component.css',
})
export class UsuariosEditarComponent implements OnInit {
  usuarios: Usuarios = new Usuarios();
  roles: Roles[] = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private rolesService: ServiceRolService,
    private usuarioService: ServiceUsuarioService
  ) {}

  ngOnInit(): void {
    const idUsuario = this.route.snapshot.paramMap.get('idUsuario');
    if (idUsuario) {
      this.usuarioService.buscarUsuarios(+idUsuario).subscribe((data) => {
        this.usuarios = data;
      });

      this.rolesService.listarRoles().subscribe((data) => {
        this.roles = data;
      });
    }
  }

  buscarEmpleado(id: number): void {
    this.usuarioService.buscarUsuarios(id).subscribe((data) => {
      this.usuarios = data;
      Swal.fire({
        title: 'Editar',
        icon: 'success',
        text: 'Información del usuario cargada',
        showConfirmButton: false,
        timer: 1500,
      });
    });
  }

  listarDepartamentos(): void {
    this.rolesService.listarRoles().subscribe((data) => {
      this.roles = data;
    });
  }

editarEmpleado(): void {

  if (!this.usuarios.nombre?.trim() || !this.usuarios.aPaterno?.trim() || !this.usuarios.aMaterno?.trim()) {
    Swal.fire({
      icon: 'warning',
      title: 'Error',
      text: 'Nombre y apellidos son obligatorios',
    });
    return;
  }


  const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
  if (!regex.test(this.usuarios.nombre) || !regex.test(this.usuarios.aPaterno) || !regex.test(this.usuarios.aMaterno)) {
    Swal.fire({
      icon: 'warning',
      title: 'Error',
      text: 'Nombre y apellidos solo deben contener letras',
    });
    return;
  }


  if (!this.usuarios.fechaNacimiento) {
    Swal.fire({
      icon: 'warning',
      title: 'Error',
      text: 'Fecha de nacimiento es obligatoria',
    });
    return;
  } else {
    const hoy = new Date();
    const nacimiento = new Date(this.usuarios.fechaNacimiento);
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();
    const dia = hoy.getDate() - nacimiento.getDate();
    if (mes < 0 || (mes === 0 && dia < 0)) {
      edad--;
    }
    if (edad < 18) {
      Swal.fire({
        icon: 'warning',
        title: 'Error',
        text: 'El usuario debe ser mayor de 18 años',
      });
      return;
    }
  }


  this.usuarioService.editarUsuarios(this.usuarios).subscribe({
    next: (data) => {
      Swal.fire({
        title: 'Editado',
        icon: 'success',
        text: 'Usuario actualizado correctamente',
        showConfirmButton: false,
        timer: 1500,
      });
      this.router.navigate(['listarUsuarios']);
    },
    error: (err) => {
      Swal.fire({
        icon: 'error',
        title: 'Error al editar',
        text: err.error || 'Ocurrió un error inesperado',
      });
    },
  });
}

}
