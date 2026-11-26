const express = require("express")
const mysql = require("mysql2")
const cors = require("cors")
const porta = 3000
const status200 = "Tudo ok"
const status500 = "Erro ao estabelecer conexão"
const app = express()
module.exports = {
    express, mysql,cors, app, porta, status200, status500
}