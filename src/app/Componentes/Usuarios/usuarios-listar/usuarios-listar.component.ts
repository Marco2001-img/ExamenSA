import { Component, OnInit } from '@angular/core';
import { Roles } from '../../../Entidades/Roles';
import { Usuarios } from '../../../Entidades/Usuarios';
import { Router } from '@angular/router';
import { ServiceRolService } from '../../../Servicies/service-rol.service';
import { ServiceUsuarioService } from '../../../ServiciesUser/service-usuario.service';
import Swal from 'sweetalert2';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-usuarios-listar',
  imports: [FormsModule],
  templateUrl: './usuarios-listar.component.html',
  styleUrl: './usuarios-listar.component.css'
})
export class UsuariosListarComponent implements OnInit{
  roles !: Roles[];
  usuarios !: Usuarios[];
  sexoBusqueda: string = '';

  constructor(private router: Router, private rolService : ServiceRolService, private usuarioService: ServiceUsuarioService){}

  ngOnInit(): void {
    this.listarRoles();
    this.listarUsuarios();
  }


  listarRoles(){
    this.rolService.listarRoles().subscribe({
      next: data => {
        console.log("roles recibidos " , data);
        this.roles = data;
      },
      error: err => {
        console.log(err);
      }
    });
  }

  listarUsuarios(){
    this.usuarioService.listarUsuarios().subscribe({
      next: data => {
        console.log("usuarios: ", data)
        this.usuarios = data;
      },
      error: err =>{
        console.log(err);
      }
    });
  }

  editarUsuarios(usuarios: Usuarios){
    this.router.navigate(['editarUsuarios', usuarios.idUsurios]);
  }

    eliminarUsuarios(idUsuarios: number) {
    Swal.fire({
      title: 'Seguro que quiere eliminar el usuario?',
      text: "Este movimiento no se puede revertir!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Si, eliminalo!',
    }).then((result) => {
      if (result.isConfirmed) {
        this.usuarioService.eliminarUsuarios(idUsuarios).subscribe({
          next: data => {
            Swal.fire({
              title: 'Eliminado!',
              text: JSON.stringify(data),
              icon: 'success',
            });
            this.listarUsuarios();
          },
          error: err => {
            Swal.fire({
              title: 'Error',
              text: 'No se pudo eliminar el empleado',
              icon: 'error'
            });
            console.error(err);
          }
        });
      } else if (result.isDismissed) {
        Swal.fire("La eliminacion fue cancelada", " ", "info");
      }
    });
  }

  buscarPorSexo() {
  const sexo = this.sexoBusqueda.trim();

  if (!sexo) {
    Swal.fire("Campo vacío", "Ingresa un puesto para buscar", "warning");
    return;
  }

  this.usuarioService.buscarPorSexo(sexo).subscribe({
    next: data => {
      this.usuarios = data;
    },
    error: err => {
      console.error("Error al buscar por puesto:", err);
      Swal.fire("Error", "No se encontraron empleados con ese puesto", "error");
    }
  });
}

}
