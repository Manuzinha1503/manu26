const{mysql, status500, status200} = require("../constantes")

const conexao = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"mercado"
})

conexao.connect((erro)=>{
    if(erro){
        console.log(status500)// Erro 
    }
    else{
        console.log(status200) // Ok
    }
})
module.exports = {
    conexao
}