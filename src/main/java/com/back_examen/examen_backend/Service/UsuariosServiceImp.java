package com.back_examen.examen_backend.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.back_examen.examen_backend.Dao.IUsuariosDao;
import com.back_examen.examen_backend.Dominio.Usuarios;

@Service
public class UsuariosServiceImp implements IUsuariosService{
    @Autowired
    private IUsuariosDao dao;


    @Override
    public void guardar(Usuarios usuarios) {
       dao.save(usuarios);
    }

    @Override
    public void editar(Usuarios usuarios) {
        dao.save(usuarios);
    }

    @Override
    public void eliminar(int idUsuarios) {
       dao.deleteById(idUsuarios);
    }

    @Override
    public Usuarios buscar(int idUsuarios) {
      return dao.findById(idUsuarios).orElse(null);
    }

    @Override
    public List<Usuarios> listar() {
       return dao.findAll(Sort.by(Sort.Direction.ASC, "nombre"));
    }

    public List<Usuarios> buscarPorSexo(String sexo){
        return dao.findBySexo(sexo);
    }

    public boolean existePorNombreCompleto(String nombre, String aPaterno, String aMaterno) {
        return dao.existsByNombreIgnoreCaseAndAPaternoIgnoreCaseAndAMaternoIgnoreCase(nombre, aPaterno, aMaterno);
    }


}
