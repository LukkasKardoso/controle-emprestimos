package com.controle.emprestimo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.controle.emprestimo.model.Emprestimo;
import com.controle.emprestimo.repository.EmprestimoRepository;

@Service
public class EmprestimoService {

    private final EmprestimoRepository repository;

    public EmprestimoService(EmprestimoRepository repository) {
        this.repository = repository;
    }

    public List<Emprestimo> listarTodos() {
        return repository.findAll();
    }

    public Emprestimo salvar(Emprestimo emprestimo) {
        return repository.save(emprestimo);
    }

    public Emprestimo atualizar(Long id, Emprestimo emprestimoAtualizado) {

        if (!repository.existsById(id)) {
            return null;
        }

        emprestimoAtualizado.setId(id);

        return repository.save(emprestimoAtualizado);
    }

    public boolean excluir(Long id) {

        if (!repository.existsById(id)) {
            return false;
        }

        repository.deleteById(id);

        return true;
    }
}