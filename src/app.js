const express = require('express');
const app = express();

app.use(express.json());

// Endpoint para obter produtos
app.get('/produtos', (req, res) => {
    const produtos = [
        { id: 1, nome: 'Produto 1', cor: 'amarela' },
        { id: 2, nome: 'Produto 2', cor: 'vermelha' },
    ];
    res.json(produtos);
});

// Endpoint para criar um novo produto
app.post('/produtos', (req, res) => {
    const novoProduto = req.body;
    // Adicione lógica para salvar o produto
    res.status(201).json(novoProduto);
});

// Inicia o servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});