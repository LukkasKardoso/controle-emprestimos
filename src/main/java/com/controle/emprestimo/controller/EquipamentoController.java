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

import com.controle.emprestimo.model.Equipamento;
import com.controle.emprestimo.service.EquipamentoService;

@RestController
@RequestMapping("/equipamentos")
public class EquipamentoController {

    private final EquipamentoService service;

    public EquipamentoController(EquipamentoService service) {
        this.service = service;
    }

    @GetMapping
    public List<Equipamento> listarTodos() {
        return service.listarTodos();
    }

    @PostMapping
    public Equipamento salvar(@RequestBody Equipamento equipamento) {
        return service.salvar(equipamento);
    }

    @PutMapping("/{id}")
    public Equipamento atualizar(
            @PathVariable Long id,
            @RequestBody Equipamento equipamento) {

        return service.atualizar(id, equipamento);
    }

    @DeleteMapping("/{id}")
    public String excluir(@PathVariable Long id) {

        boolean excluido = service.excluir(id);

        if (excluido) {
            return "Equipamento excluído com sucesso.";
        }

        return "Equipamento não encontrado.";
    }
}