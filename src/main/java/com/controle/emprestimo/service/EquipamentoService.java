package com.controle.emprestimo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.controle.emprestimo.model.Equipamento;
import com.controle.emprestimo.repository.EquipamentoRepository;

@Service
public class EquipamentoService {

    private final EquipamentoRepository repository;

    public EquipamentoService(EquipamentoRepository repository) {
        this.repository = repository;
    }

    public List<Equipamento> listarTodos() {
        return repository.findAll();
    }

    public Equipamento salvar(Equipamento equipamento) {
        return repository.save(equipamento);
    }

    public Equipamento atualizar(Long id, Equipamento equipamentoAtualizado) {

        if (!repository.existsById(id)) {
            return null;
        }

        equipamentoAtualizado.setId(id);

        return repository.save(equipamentoAtualizado);
    }

    public boolean excluir(Long id) {

        if (!repository.existsById(id)) {
            return false;
        }

        repository.deleteById(id);

        return true;
    }
}