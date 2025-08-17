package com.back_examen.examen_backend.Dominio;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;


@Entity
public class Usuarios {
    @Id
    @Column(name = "ID_USUARIO")
    private int IdUsurios;
    
    private String  nombre;
    
    @Column(name = "APP" , columnDefinition = "NVARCHAR2(100)")
    private String aPaterno;
    
    @Column(name = "APM" , columnDefinition = "NVARCHAR2(100)")
    private String aMaterno;
    
    private String sexo;
    
    private String correo;
    
    @Column(name = "FECHA_NACIMIENTO")
    private LocalDate fechaNacimiento;

    @Column(name = "FECHA_CREACION")
    private LocalDate fechaCreacion;

    @ManyToOne(fetch =  FetchType.EAGER)
    @JoinColumn(name = "ROL_ID")
    private Roles rolesId;

    public Usuarios(){}

    public Usuarios(int idUsurios, String nombre, String aPaterno, String aMaterno, String sexo, String correo,
            LocalDate fechaNacimiento, LocalDate fechaCreacion, Roles rolesId) {
        IdUsurios = idUsurios;
        this.nombre = nombre;
        this.aPaterno = aPaterno;
        this.aMaterno = aMaterno;
        this.sexo = sexo;
        this.correo = correo;
        this.fechaNacimiento = fechaNacimiento;
        this.fechaCreacion = fechaCreacion;
        this.rolesId = rolesId;
    }

    public int getIdUsurios() {
        return IdUsurios;
    }

    public void setIdUsurios(int idUsurios) {
        IdUsurios = idUsurios;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getaPaterno() {
        return aPaterno;
    }

    public void setaPaterno(String aPaterno) {
        this.aPaterno = aPaterno;
    }

    public String getaMaterno() {
        return aMaterno;
    }

    public void setaMaterno(String aMaterno) {
        this.aMaterno = aMaterno;
    }

    public String getSexo() {
        return sexo;
    }

    public void setSexo(String sexo) {
        this.sexo = sexo;
    }

    public String getCorreo() {
        return correo;
    }

    public void setCorreo(String correo) {
        this.correo = correo;
    }

    public LocalDate getFechaNacimiento() {
        return fechaNacimiento;
    }

    public void setFechaNacimiento(LocalDate fechaNacimiento) {
        this.fechaNacimiento = fechaNacimiento;
    }

    public LocalDate getFechaCreacion() {
        return fechaCreacion;
    }

    public void setFechaCreacion(LocalDate fechaCreacion) {
        this.fechaCreacion = fechaCreacion;
    }

    public Roles getRolesId() {
        return rolesId;
    }

    public void setRolesId(Roles rolesId) {
        this.rolesId = rolesId;
    }

    @Override
    public String toString() {
        return "Usuarios [IdUsurios=" + IdUsurios + ", nombre=" + nombre + ", aPaterno=" + aPaterno + ", aMaterno="
                + aMaterno + ", sexo=" + sexo + ", correo=" + correo + ", fechaNacimiento=" + fechaNacimiento
                + ", fechaCreacion=" + fechaCreacion + ", rolesId=" + rolesId + "]";
    }    
}
