require('dotenv').config();

const express = require('express');

const app = express();

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

const errorMiddleware = require('./middlewares/errorMiddleware');

app.use(express.json());

// Rotas
app.use('/auth', authRoutes);
app.use('/', userRoutes);

// Rota inexistente
app.use((req, res) => {
    res.status(404).json({
        error: 'Rota não encontrada.'
    });
});

// Tratamento global de erros
app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
