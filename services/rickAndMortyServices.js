const axios = require('axios');

async function getCharacters() {
     try {
          const response = await axios.get('https://rickandmortyapi.com/api/character');
          return response.data.results;
     } catch (error) {
          throw new Error ('Erro ao buscar personagens');
     }
}


async function getCharacterById(id) {
    try {
        const response = await axios.get(`https://rickandmortyapi.com/api/character/${id}`);
        return response.data;
    } catch (error) {
        console.error('Erro ao buscar personagem pelo ID');
        return null
    }
}

module.exports = { getCharacters, getCharacterById };