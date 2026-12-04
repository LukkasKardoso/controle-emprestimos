package com.controle.emprestimo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.controle.emprestimo.model.Usuario;
import com.controle.emprestimo.repository.UsuarioRepository;

@Service
public class UsuarioService {

    private final UsuarioRepository repository;

    public UsuarioService(UsuarioRepository repository) {
        this.repository = repository;
    }

    public List<Usuario> listarTodos() {
        return repository.findAll();
    }

    public Usuario salvar(Usuario usuario) {
        return repository.save(usuario);
    }

    public Usuario atualizar(Long id, Usuario usuarioAtualizado) {

        if (!repository.existsById(id)) {
            return null;
        }

        usuarioAtualizado.setId(id);

        return repository.save(usuarioAtualizado);
    }

    public boolean excluir(Long id) {

        if (!repository.existsById(id)) {
            return false;
        }

        repository.deleteById(id);

        return true;
    }
}