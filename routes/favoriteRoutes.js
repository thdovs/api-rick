const authenticate = require('../middlewares/authMiddleware')
const express = require('express');
const axios = require('axios');
const router = express.Router();

const {
     addFavorite,
     listFavorites,
     updateFavorite,
     removeFavorite,
     countEpisodesByFavorite,
     countTotalUniqueEpisodes
} = require('../services/favoritesService');

router.post('/', authenticate, async (req, res) => {
     try {
          const userId = req.userId;
          const { id } = req.body;

          if (!id) {
               return res.status(400).json({ message: 'ID do personagem é obrigatório' });
          }

          const response = await axios.get(`https://rickandmortyapi.com/api/character/${id}`);
          const character = response.data;

          if (!character) {
               return res.status(404).json({ message: 'Personagem não encontrado na API externa' });
          }

          await addFavorite(userId, character.id);

          res.status(201).json({ message: 'Personagem adicionado com sucesso' });
     } catch (error) {
          if (error.response && error.response.status === 404) {
               return res.status(404).json({ message: 'Personagem não encontrado na API externa' });
          }
          if (error.message === 'Personagem já está nos favoritos') {
               return res.status(400).json({ message: error.message });
          }
          if (error.message === 'Limite de favoritos atingido') {
               return res.status(403).json({ message: error.message });
          }
          console.error('Erro ao adicionar favorito:', error);
          res.status(500).json({ message: 'Erro interno ao adicionar favorito.' });
     }
});

router.get('/', authenticate, (req, res) => {
     try {
          const userId = req.userId;
          const favorites = listFavorites(userId);
          res.status(200).json(favorites);
     } catch (error) {
          console.error('Erro ao listar favoritos:', error);
          res.status(500).json({ message: 'Erro interno ao listar favoritos.' });
     }
});

router.put('/', authenticate, (req, res) => {
     try {
          const userId = req.userId;
          const { oldCharacterId, newCharacter } = req.body;
          const updatedFavorite = updateFavorite(userId, oldCharacterId, newCharacter);
          return res.status(200).json({ message: 'Favorito atualizado!', updatedFavorite });
     } catch (error) {
          if (error.message === 'Nenhum favorito encontrado.' || error.message === 'Personagem favorito não encontrado') {
               return res.status(404).json({ message: error.message });
          }
          console.error('Erro ao atualizar favorito:', error);
          res.status(500).json({ message: 'Erro interno ao atualizar favorito.' });
     }
});

router.delete('/:characterId', authenticate, (req, res) => {
     try {
          const userId = req.userId;
          const characterId = req.params.characterId;
          removeFavorite(userId, characterId);
          return res.status(200).json({ message: 'Favorito removido com sucesso!' });
     } catch (error) {
          if (error.message === 'Nenhum favorito encontrado') {
               return res.status(404).json({ message: error.message });
          }
          console.error('Erro ao remover favorito:', error);
          res.status(500).json({ message: 'Erro interno ao remover favorito.' });
     }
});

router.get('/episodes', authenticate, (req, res) => {
     try {
          const userId = req.userId;
          const result = countEpisodesByFavorite(userId);
          return res.status(200).json(result);
     } catch (error) {
          console.error('Erro ao contar episódios por favorito:', error);
          return res.status(500).json({ message: 'Erro interno ao contar episódios.' });
     }
});

router.get('/episodes/total', authenticate, (req, res) => {
     try {
          const userId = req.userId;
          const result = countTotalUniqueEpisodes(userId);
          return res.status(200).json({ totalUniqueEpisodes: result });
     } catch (error) {
          console.error('Erro ao contar total de episódios únicos:', error);
          return res.status(500).json({ message: 'Erro interno ao contar episódios únicos.' });
     }
});

module.exports = router;