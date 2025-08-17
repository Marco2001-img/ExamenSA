import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServiceRolService } from '../../../Servicies/service-rol.service';
import { Roles } from '../../../Entidades/Roles';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-roles-guardar',
  imports: [FormsModule],
  templateUrl: './roles-guardar.component.html',
  styleUrl: './roles-guardar.component.css'
})
export class RolesGuardarComponent {
  constructor(private router : Router, private service : ServiceRolService){}

  rol : Roles = new Roles();

  guardar() {

  if (!this.rol.privilegio || this.rol.privilegio.trim() === '') {
    Swal.fire({
      icon: 'warning',
      title: 'Error',
      text: 'El privilegio del rol es obligatorio',
    });
    return;
  }


  this.service.guardarRoles(this.rol).subscribe({
    next: (data) => {
      Swal.fire({
        icon: 'success',
        title: 'Guardado',
        text: data.toString(),
        showConfirmButton: false,
        timer: 2500,
      });
      this.router.navigate(['listarRoles']);
    },
    error: (err) => {
      if (err.status === 409) {

        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'El rol ya existe',
        });
      } else if (err.status === 400) {

        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'El privilegio del rol es obligatorio',
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: err.error || 'Ocurrió un error inesperado',
        });
      }
    },
  });
}



}
