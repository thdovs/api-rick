const express = require('express');
const router = express.Router();
const { getCharacters } = require('../services/rickAndMortyServices');

router.get('/characters', async (req, res) => {
     try {
          const characters = await getCharacters();
          return res.status(200).json(characters);
     } catch (error) {
          console.error('Erro ao buscar personagens:', error);
          return res.status(500).json({ message: 'Erro ao buscar personagens.' });
     }
});

module.exports = router;
