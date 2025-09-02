const express = require('express')
const app = express()
const port = 3000

app.use(express.json())

let alunos = []

app.post('/alunos', (req, res) => {
    const { ra, nome, turma} = req.body;
    if (!ra || !nome || !turma) {
      return res.status(400).json({ error: 'RA, nome e turma são obrigatórios.' });
    }
    if (alunos.find(aluno => aluno.ra === ra)) {
      return res.status(400).json({ error: 'RA já cadastrado.' });
    }
    alunos.push({ ra, nome, turma, cursos: [] });
    res.status(201).json({ message: 'Aluno cadastrado com sucesso.' });

})

app.post('/alunos-curso/add', (req, res) => {
  const { ra, curso } = req.body;
  if (!ra || !curso) {
    return res.status(400).json({ error: 'RA e curso obrigatórios.' });
  }
  const aluno = alunos.find(aluno => aluno.ra === ra);
  if (!aluno) {
    return res.status(404).json({ error: 'Aluno não encontrado.' });
  }
  if (aluno.cursos.includes(curso)) {
    return res.status(400).json({ error: 'Curso já cadastrado.' });
  }
  aluno.cursos.push(curso);
  res.status(201).json({ message: 'Curso adicionado.' });
});

app.put('/alunos', (req, res) => {
  const { ra, nome, turma } = req.body;
  const aluno = alunos.find(aluno => aluno.ra === ra);
  if (!aluno) {
    return res.status(404).json({ error: 'Aluno não encontrado.' });
  }
  aluno.nome = nome;
  aluno.turma = turma;
  res.status(200).json({ message: 'Aluno atualizado.' });
});


app.put('/alunos-curso', (req, res) => {
  const { ra, curso , novoCurso} = req.body;

  const aluno = alunos.find(aluno => aluno.ra === ra);
  if (!aluno) {
    return res.status(404).json({ error: 'Aluno não encontrado.' });
  }
  const index = aluno.cursos.indexOf(curso);
  if (index === -1) {
    return res.status(404).json({ error: 'Curso não encontrado.' });
  }
  aluno.cursos[index] = novoCurso;
  res.status(200).json({ message: 'Curso atualizado.' });
});


app.delete('/alunos', (req, res) => {
  const { ra } = req.body;
  const index = alunos.findIndex(aluno => aluno.ra === ra);
  if (index === -1) {
    return res.status(404).json({ error: 'Aluno não encontrado.' });
  }
  alunos.splice(index, 1);
  res.status(200).json({ message: 'Aluno removido.' });
});

app.delete('/alunos-curso', (req, res) => {
  const { ra, curso } = req.body;
  const aluno = alunos.find(aluno => aluno.ra === ra);
  if (!aluno) {
    return res.status(404).json({ error: 'Aluno não encontrado.' });
  }
  if (!aluno.cursos.includes(curso)) {
    return res.status(404).json({ error: 'Curso não encontrado.' });
  }
  aluno.cursos = aluno.cursos.filter(c => c !== curso);
  res.status(200).json({ message: 'Curso removido.' });
});


app.get('/alunos', (req, res) => {
  res.json(alunos);
});

app.get('/alunos/:ra', (req, res) => {
  const { ra } = req.params;
  const aluno = alunos.find(aluno => aluno.ra === ra);
  if (!aluno) {
    return res.status(404).json({ error: 'Aluno não encontrado.' });
  }
  res.json(aluno);
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

