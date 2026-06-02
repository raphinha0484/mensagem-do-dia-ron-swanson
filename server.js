const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuração do EJS e arquivos estáticos
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// Rota Principal
app.get('/', async (path, res) => {
    try {
        // Consome a API pedindo 3 frases aleatórias
        const response = await axios.get('https://ron-swanson-quotes.herokuapp.com/v2/quotes/3');
        const quotes = response.data;

        // Renderiza o arquivo index.ejs passando as frases
        res.render('index', { quotes: quotes });
    } catch (error) {
        console.error('Erro ao buscar dados da API:', error.message);
        res.render('index', { 
            quotes: [
                "Não consegui carregar a sabedoria de Ron Swanson hoje.",
                "Capitalismo: A forma que a natureza tem de determinar quem é inteligente e quem é pobre.",
                "O erro foi seu por esperar algo de mim."
            ] 
        });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});