package com.back_examen.examen_backend.Service;

import java.util.List;

import com.back_examen.examen_backend.Dominio.Roles;

public interface IRolesService {
    public void guardar(Roles roles);
    public void editar(Roles roles);
    public void eliminar(int idRoles);
    public Roles buscar(int idRoles);
    public List<Roles> listar();
}
