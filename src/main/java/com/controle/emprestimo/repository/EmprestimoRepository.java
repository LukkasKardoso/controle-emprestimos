package com.controle.emprestimo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.controle.emprestimo.model.Emprestimo;

public interface EmprestimoRepository extends JpaRepository<Emprestimo, Long> {

}