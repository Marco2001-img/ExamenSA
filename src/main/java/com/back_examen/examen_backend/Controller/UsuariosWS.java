package com.back_examen.examen_backend.Controller;

import java.time.LocalDate;
import java.time.Period;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.back_examen.examen_backend.Dominio.Usuarios;
import com.back_examen.examen_backend.Service.RolesServiceImp;
import com.back_examen.examen_backend.Service.UsuariosServiceImp;

@RestController
@RequestMapping(path = "api/Usuarios")
@CrossOrigin(origins = "*")
public class UsuariosWS {

    @Autowired
    private UsuariosServiceImp service;

    @Autowired
    private RolesServiceImp rolesService;

    @GetMapping
    public ResponseEntity<?> listar() {
        List<Usuarios> usuarios = service.listar();
        if (usuarios.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("NO HAY REGISTROS");
        } else {
            return ResponseEntity.ok(usuarios);
        }
    }

    @GetMapping("/{idUsuarios}")
    public ResponseEntity<?> buscar(@PathVariable int idUsuarios) {
        Usuarios encontrado = service.buscar(idUsuarios);
        return ResponseEntity.ok(encontrado);
    }

    @PostMapping
    public ResponseEntity<?> guardar(@RequestBody Usuarios usuarios) {

        if (usuarios.getNombre() != null && usuarios.getaPaterno() != null && usuarios.getaMaterno() != null) {
            boolean duplicado = service.existePorNombreCompleto(
                    usuarios.getNombre(), usuarios.getaPaterno(), usuarios.getaMaterno());
            if (duplicado) {
                return ResponseEntity.status(HttpStatus.CONFLICT).body("Usuario ya registrado");
            }
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Nombre y apellidos son obligatorios");
        }

        String regex = "^[a-zA-ZáéíóúÁÉÍÓÚñÑ\\s]+$";
        if (!usuarios.getNombre().matches(regex) ||
                !usuarios.getaPaterno().matches(regex) ||
                !usuarios.getaMaterno().matches(regex)) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Nombre y apellidos solo deben contener letras");
        }

        if (usuarios.getFechaNacimiento() != null) {
            LocalDate hoy = LocalDate.now();
            Period edad = Period.between(usuarios.getFechaNacimiento(), hoy);
            if (edad.getYears() < 18) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("El usuario debe ser mayor de 18 años");
            }
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Fecha de nacimiento es obligatoria");
        }

        String nombre = usuarios.getNombre().toLowerCase().trim().replaceAll("\\s+", "");
        String apellido = usuarios.getaPaterno().toLowerCase().trim().replaceAll("\\s+", "");
        String correo = nombre + "." + apellido + "@enucom.com.mx";
        usuarios.setCorreo(correo); 

        service.guardar(usuarios);
        return ResponseEntity.ok("Usuario guardado correctamente");
    }

    @PutMapping
    public ResponseEntity<?> editar(@RequestBody Usuarios usuarios) {
        service.editar(usuarios);
        return ResponseEntity.ok("editado exitosamente");
    }

    @DeleteMapping("/{idUsuarios}")
    public ResponseEntity<?> eliminar(@PathVariable int idUsuarios) {
        service.eliminar(idUsuarios);
        return ResponseEntity.ok("eliminado exitosamente");
    }

    @GetMapping("/buscarPorSexo/{sexo}")
    public ResponseEntity<?> buscarPorSexo(@PathVariable String sexo) {
        List<Usuarios> usuario = service.buscarPorSexo(sexo);
        return ResponseEntity.ok(usuario);
    }

}
