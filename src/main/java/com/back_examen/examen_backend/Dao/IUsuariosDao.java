package com.back_examen.examen_backend.Dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.back_examen.examen_backend.Dominio.Usuarios;

public interface IUsuariosDao extends JpaRepository<Usuarios,Integer>{
        @Query(value = "SELECT * FROM USUARIOS U WHERE UPPER(U.SEXO) = UPPER(:sexo)", nativeQuery = true)
        public List<Usuarios> findBySexo(String sexo);

        boolean existsByNombreIgnoreCaseAndAPaternoIgnoreCaseAndAMaternoIgnoreCase(
                String nombre, String aPaterno, String aMaterno
        );
}
