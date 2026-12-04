package com.controle.emprestimo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.controle.emprestimo.model.Devolucao;

public interface DevolucaoRepository extends JpaRepository<Devolucao, Long> {

}