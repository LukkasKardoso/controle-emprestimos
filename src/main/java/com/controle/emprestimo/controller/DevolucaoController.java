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

import com.controle.emprestimo.model.Devolucao;
import com.controle.emprestimo.service.DevolucaoService;

@RestController
@RequestMapping("/devolucoes")
public class DevolucaoController {

    private final DevolucaoService service;

    public DevolucaoController(DevolucaoService service) {
        this.service = service;
    }

    @GetMapping
    public List<Devolucao> listarTodos() {
        return service.listarTodos();
    }

    @PostMapping
    public Devolucao salvar(@RequestBody Devolucao devolucao) {
        return service.salvar(devolucao);
    }

    @PutMapping("/{id}")
    public Devolucao atualizar(
            @PathVariable Long id,
            @RequestBody Devolucao devolucao) {

        return service.atualizar(id, devolucao);
    }

    @DeleteMapping("/{id}")
    public String excluir(@PathVariable Long id) {

        boolean excluido = service.excluir(id);

        if (excluido) {
            return "Devolução excluída com sucesso.";
        }

        return "Devolução não encontrada.";
    }
}