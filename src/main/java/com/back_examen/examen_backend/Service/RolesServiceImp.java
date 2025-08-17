package com.back_examen.examen_backend.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.back_examen.examen_backend.Dao.IRolesDao;
import com.back_examen.examen_backend.Dominio.Roles;

@Service
public class RolesServiceImp implements IRolesService{

    @Autowired
    private IRolesDao dao;

    @Override
    public void guardar(Roles roles) {
        dao.save(roles);
    }

    @Override
    public void editar(Roles roles) {
       dao.save(roles);
    }

    @Override
    public void eliminar(int idRoles) {
      dao.deleteById(idRoles);
    }

    @Override
    public Roles buscar(int idRoles) {
       return dao.findById(idRoles).orElse(null);
    }

    @Override
    public List<Roles> listar() {
       return dao.findAll(Sort.by(Sort.Direction.ASC, "privilegio"));
    }

    public Roles buscarPorPrivilegio(String nombre){
        return dao.findByPrivilegioIgnoreCaseContaining(nombre);
    }

    public boolean existeRolDuplicado(String privilegio) {
        return dao.existsByPrivilegioIgnoreCase(privilegio);
    }
    
}
