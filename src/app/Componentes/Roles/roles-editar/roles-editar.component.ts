import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ServiceRolService } from '../../../Servicies/service-rol.service';
import { Roles } from '../../../Entidades/Roles';
import Swal from 'sweetalert2';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-roles-editar',
  imports: [FormsModule],
  templateUrl: './roles-editar.component.html',
  styleUrl: './roles-editar.component.css'
})
export class RolesEditarComponent implements OnInit{
  constructor(private router : Router, private service : ServiceRolService, private route : ActivatedRoute){}

  rol : Roles = new Roles();

  ngOnInit(): void {
    const idRol = this.route.snapshot.paramMap.get('idRol');
    if(idRol){
      this.buscar(Number(idRol));
    }
  }

    buscar(idRol : number){
    this.service.buscarRoles(idRol).subscribe(data =>{
      this.rol = data;
      Swal.fire({
        title : "Editar",
        icon : "success",
        text : "Informacion cargada",
        showConfirmButton: false,
        timer: 1500
      })
    })
  }

  editar()
  {
    this.service.editarRoles(this.rol).subscribe( data => {
        Swal.fire({
        title : "Editar",
        icon : "success",
        text : JSON.stringify(data),
        showConfirmButton: false,
        timer: 1500
      });
      this.router.navigate(['listarRoles']);
    })
  }

}
