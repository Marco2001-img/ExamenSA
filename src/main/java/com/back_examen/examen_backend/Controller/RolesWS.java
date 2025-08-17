package com.back_examen.examen_backend.Controller;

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

import com.back_examen.examen_backend.Dominio.Roles;
import com.back_examen.examen_backend.Service.RolesServiceImp;

@RestController
@RequestMapping(path = "api/Roles")
@CrossOrigin(origins = "*")
public class RolesWS {

    @Autowired
    private RolesServiceImp service;

    @GetMapping(value = "listar")
    public ResponseEntity<?> listar() {
        List<Roles> rol = service.listar();
        if (rol.isEmpty()) {
            return ResponseEntity.ofNullable("No hay registros");
        } else {
            return ResponseEntity.ok(rol);
        }
    }

    @PostMapping(value = "guardar")
    public ResponseEntity<String> guardar(@RequestBody Roles roles) {
       
        if (roles.getPrivilegio() != null && !roles.getPrivilegio().trim().isEmpty()) {
            boolean rolRepetido = service.existeRolDuplicado(roles.getPrivilegio().trim());
            if (rolRepetido) {
                return ResponseEntity.status(HttpStatus.CONFLICT).body("El rol ya existe");
            }
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("El privilegio del rol es obligatorio");
        }

       
        service.guardar(roles);
        return ResponseEntity.ok("Rol guardado");
    }

    @GetMapping(value = "buscar/{idRoles}")
    public ResponseEntity<Roles> buscar(@PathVariable int idRoles) {
        Roles encontrado = service.buscar(idRoles);
        return ResponseEntity.ok(encontrado);
    }

    @PutMapping(value = "editar")
    public ResponseEntity<String> editar(@RequestBody Roles roles) {
        service.editar(roles);
        return ResponseEntity.ok("actualizado correctamente");
    }

    @DeleteMapping(value = "eliminar/{id}")
    public ResponseEntity<String> eliminar(@PathVariable("id") int idRoles) {
        service.eliminar(idRoles);
        return ResponseEntity.ok("eliminado correctamente");
    }

    @GetMapping(value = "buscarPorPrivilegio/{privilegio}")
    public ResponseEntity<?> buscarPorPrivilegio(@PathVariable String privilegio) {
        Roles encontrado = service.buscarPorPrivilegio(privilegio);
        if (encontrado == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("no existe registro");
        } else {
            return ResponseEntity.ok(encontrado);
        }
    }

}
