package com.controle.emprestimo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.controle.emprestimo.model.Equipamento;

public interface EquipamentoRepository extends JpaRepository<Equipamento, Long> {

}