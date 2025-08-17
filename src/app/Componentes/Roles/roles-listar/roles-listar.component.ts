import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ServiceRolService } from '../../../Servicies/service-rol.service';
import { Roles } from '../../../Entidades/Roles';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-roles-listar',
  imports: [CommonModule, FormsModule],
  templateUrl: './roles-listar.component.html',
  styleUrl: './roles-listar.component.css',
})
export class RolesListarComponent implements OnInit {
  constructor(private router: Router, private service: ServiceRolService) {}
  roles: Roles[] = [];
  privilegioBuscar: string = '';

  ngOnInit(): void {
    this.listarRoles();
  }

  listarRoles() {
    this.service.listarRoles().subscribe(
      (data) => {
        console.log('datis recibidos: ', data);
        this.roles = data;
      },
      (error) => {
        console.error(error);
      }
    );
  }

  editarButton(rol: Roles) {
    this.router.navigate(['editarRoles', rol.idRol]);
  }

  eliminarButton(idRol: number) {
    Swal.fire({
      title: 'Seguro que quiere eliminar el registro?',
      text: 'Este movimiento no se puede revertir!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Si, eliminalo!',
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.eliminarRoles(idRol).subscribe((data) => {
          Swal.fire({
            title: 'Eliminado!',
            text: JSON.stringify(data),
            icon: 'success',
          });
          this.listarRoles();
        });
      } else if (result.isDismissed) {
        Swal.fire('La eliminacion fue cancelada', ' ', 'info');
      }
    });
  }

  trackByRolesId(index: number, rol: Roles): number {
    return rol.idRol;
  }

  buscarRol() {
    if (this.privilegioBuscar.trim() === '') {
      Swal.fire('Campo vacío', 'Ingresa un privilegio para buscar', 'warning');
      this.listarRoles();
      return;
    }

    this.service.buscarPorPrivilegio(this.privilegioBuscar.trim()).subscribe({
      next: (rol) => {
        this.roles = rol ? [rol] : [];
        if (!rol) {
          Swal.fire(
            'No encontrado',
            'No existe un rol con ese privilegio',
            'info'
          );
        }
      },
      error: (err) => {
        console.error(err);
        this.roles = [];
        Swal.fire('Error', 'Ocurrió un error al buscar el rol', 'error');
      },
    });
  }
}
