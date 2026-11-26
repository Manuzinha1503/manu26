const{express,cors, app, porta, status200, status500} = require("./constantes")
const{conexao} = require("./banco")
app.get("/", (req,res)=>{
    try{
        return res.status(status200)
    }
    catch(erro){
    return res.status(500).json({mensagem: status500})
    }
})
app.get("./categorias", (res,req)=>{
const sql = "SELECT * FROM categorias"
conexao.query(sql,(erro,resultado)=>{
    if(erro){
        return res.status(500).json({mensagem: status500})
    }
    else{
        return res.status(200). json(resultado);
    }
})
})
app.get("/produtos",(req,res)=>{
   const sql = "SELECT nome_produto, quantidade_produto, preco_produto, nome_categoria FROM produtos INNER JOIN categotias ON produtos.id_categoria = categorias.id_categorias"
   conexao.query(sql, (erro,resultado)=>{
    if(erro){
        return res.status(500).json({mensagem: status500})
    }
    else{
        return res.status(200).json(resultado);
    }
   }) 
})
 app.listen(porta,()=>{console.log("Servidor rodando na porta: " + porta)})