const express = require ('express');
const app = express();
const port = 3000;

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});


const alunos =[
    {id:1,nome: "carlos" ,media:7.5},
    {id:2,nome: "Luana" ,media:5.5},
    {id:3,nome: "Pablita" ,media:8.9},
    {id:4,nome: "Juan" ,media:3.6},
    {id:5,nome: "Dimitre" ,media:9.9},
]

app.get('/alunos',(req,res)=>{ /* get pega da rota aluno recebendo requisisção e enviando resposta */
    res.json(alunos)
});

app.get('/alunos/:id', (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find(a => a.id === id);

  if (!aluno) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  res.json(aluno);
});
