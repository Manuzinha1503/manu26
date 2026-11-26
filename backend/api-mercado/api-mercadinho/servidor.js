const{status400, status404, status201, status500, 
    status200, app, porta} = require("../constantes")
const{conexao} = require("./banco")

// node --watch servidor
app.get("/", (req, res)=>{
    return res.status(200).json({mensagem: status200})
})
app.get("/usuarios", (req, res)=>{
    const sql = "SELECT * FROM usuarios";
    conexao.query(sql, (erro, resultado)=>{
        if(erro){
            return res.status(500).json({mensagem: status500})
        }
        else{
            return res.status(200).json(resultado)
        }
    })

})

app.get("/usuarios/:id", (req, res)=>{
const id = Number(req.params.id);
const sql = "SELECT * FROM usuarios WHERE id_usuario = ?"
    conexao.query(sql, [id], (erro, resultado)=>{
        if(erro){
            return res.status(500).json({mensagem: status500})
        }
        if(resultado.length === 0){
            return res.status(404).json({mensagem: status404})
        }
        return res.status(200).json(resultado)
    })
})

app.get("/Novosusuarios/:id", (req, res)=>{
const id = Number(req.params.id);
const sql = 'SELECT * FROM usuarios WHERE id_usuario = $(id)'
    conexao.query(sql, (erro, resultado)=>{
        if(erro){
            return res.status(500).json({mensagem: status500})
        }
        if(resultado.length === 0){
            return res.status(404).json({mensagem: status404})
        }
        return res.status(200).json(resultado)
    })
})
app.get("/categorias", (req, res)=>{
    const sql = "SELECT * FROM categorias";
    conexao.query(sql, (erro, resultado)=>{
        if(erro){
            return res.status(500).json({mensagem: status500})
        }
        else{
            return res.status(200).json(resultado);
        }
    })
})
app.get("/produtos", (req, res)=>{
    const sql = "SELECT * FROM produtos";
     conexao.query(sql, (erro, resultado)=>{
        if(erro){
            return res.status(500).json({mensagem: status500})
        }
        else{
            return res.status(200).json(resultado)
        }
     })
})
app.listen(porta, ()=>{console.log("Servidor rodando na porta: " + porta)})