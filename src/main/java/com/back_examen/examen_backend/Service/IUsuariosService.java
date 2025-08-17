package com.back_examen.examen_backend.Service;

import java.util.List;

import com.back_examen.examen_backend.Dominio.Usuarios;

public interface IUsuariosService {
    public void guardar(Usuarios usuarios);
    public void editar(Usuarios usuarios);
    public void eliminar(int idUsuarios);
    public Usuarios buscar(int idUsuarios);
    public List<Usuarios> listar();
}
