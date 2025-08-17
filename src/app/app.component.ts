import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule,CommonModule,RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'FrontExamen';
  constructor(private router: Router){}


  listarRol()
  {
    this.router.navigate(['listarRoles'])
  }

  guardarRol(){
    this.router.navigate(['guardadoRoles']);
  }

  listarUsuarios()
  {
    this.router.navigate(['listarUsuarios'])
  }

  guardarUsuarios()
  {
    this.router.navigate(['guardarUsuarios'])
  }
}
