package com.controle.emprestimo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.controle.emprestimo.model.Devolucao;
import com.controle.emprestimo.repository.DevolucaoRepository;

@Service
public class DevolucaoService {

    private final DevolucaoRepository repository;

    public DevolucaoService(DevolucaoRepository repository) {
        this.repository = repository;
    }

    public List<Devolucao> listarTodos() {
        return repository.findAll();
    }

    public Devolucao salvar(Devolucao devolucao) {
        return repository.save(devolucao);
    }

    public Devolucao atualizar(Long id, Devolucao devolucaoAtualizada) {

        if (!repository.existsById(id)) {
            return null;
        }

        devolucaoAtualizada.setId(id);

        return repository.save(devolucaoAtualizada);
    }

    public boolean excluir(Long id) {

        if (!repository.existsById(id)) {
            return false;
        }

        repository.deleteById(id);

        return true;
    }
}