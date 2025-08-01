require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());

const authRoutes = require('./routes/authRoutes');
const charactersRoutes = require('./routes/charactersRoutes');
const favoritesRoutes = require('./routes/favoriteRoutes')

app.use('/auth', authRoutes);
app.use('/characters', charactersRoutes);
app.use('/favorites', favoritesRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
     console.log(`Servidor rodando na porta ${PORT}`);
})