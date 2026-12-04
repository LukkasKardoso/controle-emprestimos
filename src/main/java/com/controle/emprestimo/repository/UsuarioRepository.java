package com.controle.emprestimo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.controle.emprestimo.model.Usuario;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

}