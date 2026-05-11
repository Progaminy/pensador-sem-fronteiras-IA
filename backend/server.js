const express = require('express');
const cors = require('cors');
const path = require('path');
const OpenAI = require('openai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Configurar OpenRouter
const openai = new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.OPENROUTER_API_KEY,
    defaultHeaders: {
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'Pensador Sem Fronteira',
    },
});

// ===== OPENROUTER API =====
app.post('/api/gemini', async (req, res) => {
    try {
        const completion = await openai.chat.completions.create({
            model: 'deepseek/deepseek-chat',  // DeepSeek grátis
            messages: [
                {
                    role: 'system',
                    content: 'És o Pensador Sem Fronteira, um assistente prestativo. Responde sempre em português de forma clara e útil.',
                },
                {
                    role: 'user',
                    content: req.body.prompt,
                },
            ],
            temperature: 0.7,
            max_tokens: 2000,
        });

        res.json({
            response: completion.choices[0].message.content,
            mode: 'openrouter',
        });

    } catch (error) {
        console.error('Erro OpenRouter:', error.message);
        res.json({
            error: 'Pensador IA normal não Disponível',
            mode: 'fallback_required',
        });
    }
});

// Fallback authentication
const authenticateFallback = (req, res, next) => {
    const { username, code } = req.body;
    if (username === process.env.FALLBACK_USER && code === process.env.FALLBACK_CODE) {
        next();
    } else {
        res.status(401).json({ error: 'Autenticação fallback inválida' });
    }
};

app.post('/api/fallback', authenticateFallback, (req, res) => {
    res.json({
        message: 'Fallback mode activated',
        mode: 'fallback',
        authenticated: true,
    });
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, () => {
    console.log(`🧠 Pensador Sem Fronteira rodando na porta ${PORT}`);
    console.log(`🤖 OpenRouter + DeepSeek (GRÁTIS)`);
});