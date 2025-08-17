package com.back_examen.examen_backend.Dominio;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;

@Entity
public class Roles {
    @Id
    private int idRol;
    private String privilegio;

    @OneToMany(mappedBy = "rolesId", cascade = CascadeType.ALL)
    List<Usuarios> list = new ArrayList<>();

    public Roles(){}

    public Roles(int idRol, String privilegio) {
        this.idRol = idRol;
        this.privilegio = privilegio;
    }

    public int getIdRol() {
        return idRol;
    }

    public void setIdRol(int idRol) {
        this.idRol = idRol;
    }

    public String getPrivilegio() {
        return privilegio;
    }

    public void setPrivilegio(String privilegio) {
        this.privilegio = privilegio;
    }

    @Override
    public String toString() {
        return "Roles [idRol=" + idRol + ", privilegio=" + privilegio + ", list=" + list + "]";
    }

    
}
