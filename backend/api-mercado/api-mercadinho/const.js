const express = require("express");
const mysql = require("mysql2");
const app = express();
const porta = 3000;

const API_URL = "htpp://172.20.28.133:3000/";
const status500 = "Erro ao estabelecer conexão!";
const status200 = "Tudo ok!";
const status201 = "Cadastro realizado com sucesso!"
const status404 = "Não encontrado!"
const status400 = "Preencha todos os campos!"
const status401 = "E-mail ou senha incorreta!"

module.exports = {
    express,
    mysql,
    app,
    porta,
    status200,
    status201,
    status404,
    status400,
    status401,
    status500
}