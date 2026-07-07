import express from 'express'
import cors from 'cors'
import {prisma} from "./lib/prisma.ts"

const app = express()
app.use (express.json())
app.use (cors())
const PORT = 3000

//rota get geral de pessoas

app.get ('/pessoas', async (req, res) =>{
    try{
    const getPessoas = await prisma.pessoa.findMany()
    return res.status(200).send(getPessoas)
    }
    catch(err){
        return res.status(404).json("Erro ao bsucar pessoa.")
    }
})

//rota get pessoas por id

app.get ('/pessoas/:id', async (req, res) =>{
    const {id} = req.params;
    try{
        const getPessoa = await prisma.pessoa.findUnique({
            where: {id: Number(id)}
        })
        return res.status(200).json(getPessoa)
    }
    catch(err){
        return res.status(404).json("Erro ao buscar pessoa")
    }
})

//rota post de pessoas

app.post ('/pessoas', async (req,res) =>{
    const {nome, cpf} = req.body;
    try{
        const postPessoa = await prisma.pessoa.create({
            data: {
                nome,
                cpf: {
                    create: {cpf}
                }
            },
            include: {cpf:true}
        })
        return res.status(201).json(postPessoa)
    }
    catch(err){
        return res.status(400).json("Erro ao criar pessoa.")
    }
})

//rota pra atualizar pessoas

app.put ('/pessoas/:id', async (req, res) =>{
    const {id} = req.params;
    try{
    const {nome,cpf} = req.body;
    const putPessoa = await prisma.pessoa.update({
        where: {id: Number(id)},
        data: {
            nome,
            cpf:{
                upsert:{
                    create: {cpf},
                    update: {cpf}
                }
            }
        },
        include: {cpf:true}
    });
    return res.status(201).json(putPessoa)
}
catch(err){
    return res.status(400).json("Vai dar o cu.")
}
})

//rota pra deletar pessoa

app.delete ('/pessoas/:id', async (req, res) =>{
    const {id} = req.params;
    try{
    const deletePessoa = await prisma.pessoa.delete({
        where: {id: Number(id)}
    })
    return res.status(200).json("Não vai aparecer nada ent fodasse")
}
catch (err){
    return res.status(400).json("aids rabo")
}
})


app.listen (PORT, () => {
    console.log(`Server rodando na porta: ${PORT}.`)
})