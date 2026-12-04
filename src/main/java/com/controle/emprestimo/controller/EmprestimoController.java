package com.controle.emprestimo.controller;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.controle.emprestimo.model.Emprestimo;
import com.controle.emprestimo.service.EmprestimoService;

@RestController
@RequestMapping("/emprestimos")
public class EmprestimoController {

    private final EmprestimoService service;

    public EmprestimoController(EmprestimoService service) {
        this.service = service;
    }

    @GetMapping
    public List<Emprestimo> listarTodos() {
        return service.listarTodos();
    }

    @PostMapping
    public Emprestimo salvar(@RequestBody Emprestimo emprestimo) {
        return service.salvar(emprestimo);
    }

    @PutMapping("/{id}")
    public Emprestimo atualizar(
            @PathVariable Long id,
            @RequestBody Emprestimo emprestimo) {

        return service.atualizar(id, emprestimo);
    }

    @DeleteMapping("/{id}")
    public String excluir(@PathVariable Long id) {

        boolean excluido = service.excluir(id);

        if (excluido) {
            return "Empréstimo excluído com sucesso.";
        }

        return "Empréstimo não encontrado.";
    }
}