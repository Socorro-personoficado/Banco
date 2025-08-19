const express = require('express');
const Usuario = require('../model/Usuario');
const MeuTokenJWT = require('../model/MeuTokenJWT');

module.exports = class UsuarioControl {

    // Login do usuário
    async login(request, response) {
        const usuario = new Usuario();

        usuario.gmail = request.body.usuario.gmail;
        usuario.senhaUsuario = request.body.usuario.senha;

        const logado = await usuario.autenticar();

        if (logado) {
            const payloadToken = {
                gmail: usuario.gmail,
                senha: usuario.senhaUsuario,
            };
            const jwt = new MeuTokenJWT();
            const token_string = jwt.gerarToken(payloadToken);

            response.status(200).send({
                cod: 1,
                status: true,
                msg: "Login efetuado com sucesso",
                token: token_string
            });
        } else {
            response.status(401).send({
                cod: 2,
                status: false,
                msg: "Login inválido"
            });
        }
    }

    // Buscar todos os usuários
    async readAll(request, response) {
        const usuario = new Usuario();
        const dadosUsuarios = await usuario.readAll();

        if (dadosUsuario) {
            response.status(200).send({
                cod: 1,
                status: true,
                usuarios: dadosUsuarios
            });
        } else {
            response.status(401).send({
                cod: 2,
                status: false,
                msg: "Nenhum usuário encontrado"
            });
        }
    }

    // Buscar usuário pelo gmail
    async readByGmail(request, response) {
        const usuario = new Usuario();
        usuario.gmail = request.params.gmail;

        const dadosUsuario = await usuario.readByGmail();

        if (dadosUsuario) {
            response.status(200).send({
                cod: 1,
                status: true,
                usuario: dadosUsuario
            });
        } else {
            response.status(404).send({
                cod: 2,
                status: false,
                msg: "Usuário não encontrado"
            });
        }
    }

    // Criar novo usuário
    async create(request, response) {
        const usuario = new Usuario();

        usuario.gmail = request.body.usuario.gmail;
        usuario.nomeUsuario = request.body.usuario.nome_usuario;
        usuario.senhaUsuario = request.body.usuario.senha_usuario;

        const criado = await usuario.create();

        if (criado) {
            response.status(201).send({
                cod: 1,
                status: true,
                usuario: {
                    gmail: usuario.gmail,
                    nome_usuario: usuario.nomeUsuario,
                    senha_usuario: usuario.senhaUsuario
                }
            });
        } else {
            response.status(400).send({
                cod: 2,
                status: false,
                msg: "Falha ao cadastrar usuário"
            });
        }
    }

    // Atualizar dados do usuário
    async update(request, response) {
        const usuario = new Usuario();

        usuario.gmail = request.params.gmail;
        usuario.nomeUsuario = request.body.usuario.nome_usuario;
        usuario.senhaUsuario = request.body.usuario.senha_usuario;

        const atualizado = await usuario.update();

        if (atualizado) {
            response.status(200).send({
                cod: 1,
                status: true,
                usuario: {
                    gmail: usuario.gmail,
                    nome_usuario: usuario.nomeUsuario,
                    senha_usuario: usuario.senhaUsuario
                }
            });
        } else {
            response.status(400).send({
                cod: 2,
                status: false,
                msg: "Falha ao atualizar usuário"
            });
        }
    }

    // Deletar usuário
    async delete(request, response) {
        const usuario = new Usuario();
        usuario.gmail = request.params.gmail;

        const deletado = await usuario.delete();

        if (deletado) {
            response.status(200).send({
                cod: 1,
                status: true,
                msg: "Usuário deletado com sucesso"
            });
        } else {
            response.status(400).send({
                cod: 2,
                status: false,
                msg: "Falha ao deletar usuário"
            });
        }
    }
};