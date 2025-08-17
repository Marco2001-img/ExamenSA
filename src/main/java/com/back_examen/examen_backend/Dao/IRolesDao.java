package com.back_examen.examen_backend.Dao;

import org.springframework.data.jpa.repository.JpaRepository;

import com.back_examen.examen_backend.Dominio.Roles;

public interface IRolesDao extends JpaRepository<Roles,Integer>{
    public Roles findByPrivilegioIgnoreCaseContaining(String texto);

     boolean existsByPrivilegioIgnoreCase(String privilegio);
}
