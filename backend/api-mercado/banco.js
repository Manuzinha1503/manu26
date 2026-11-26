const{express, mysql,cors, app, porta, status200, status500} = require("./constantes")
const conexao = mysql.createPool({
    host:"localhost",
    user:"root",
    password:"",
    database:"mercado",
})
conexao.getConnection((erro)=>{
    if(erro){
        console.log(status500)
    }
    else{
        console.log(status200)
    }
})
module.exports={
    conexao
}