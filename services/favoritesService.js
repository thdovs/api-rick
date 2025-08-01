const { getCharacterById } = require('./rickAndMortyServices'); 
const userFavorites = {};

async function addFavorite(userId, characterId) {
      console.log(`>>> addFavorite foi chamado com userId=${userId}, characterId=${characterId}`);
    if (!userFavorites[userId]) {
        userFavorites[userId] = [];
    }

    const alreadyFavorited = userFavorites[userId].some(fav => fav.id === characterId);
    if (alreadyFavorited) {
        throw new Error('Personagem já está nos favoritos');
    }

    if (userFavorites[userId].length >= 3) {
        throw new Error('Limite de favoritos atingido');
    }

    let character;
    try {
        character = await getCharacterById(characterId);
    } catch (error) {
        console.error('Erro ao buscar personagem pelo ID na API externa:', error.message);
        throw new Error('Erro ao buscar personagem pelo ID');
    }

    userFavorites[userId].push(character);
}


function listFavorites(userId) {
     return userFavorites[userId] || [];
}

function updateFavorite(userId, oldCharacterId, newCharacter) {
     const favorites = userFavorites[userId];
     if(!favorites) {
          throw new Error('Nenhum favorito encontrado.');
     }

     const index = favorites.findIndex(c => c.id === oldCharacterId);
     if (index === -1) {
          throw new Error('Personagem favorito não encontrado');
     }

     favorites[index] = newCharacter;

     return favorites[index];
}

function removeFavorite(userId, oldCharacterId) {
     const favorites = userFavorites[userId];
     if (!favorites) {
          throw new Error('Nenhum favorito encontrado');
     }

     userFavorites[userId] = favorites.filter(c => c.id !== oldCharacterId); 
}

function countEpisodesByFavorite(userId) {
     const favorites = userFavorites[userId];
     if (!favorites || favorites.length === 0) {
          return [];
     }
     const result = favorites.map(character => {
          return{
               name: character.name,
               episodeCount: character.episode.length
          };
     }) 
     return result;
}

function countTotalUniqueEpisodes(userId) {
     const favorites = userFavorites[userId];

     if (!favorites || favorites.length === 0) {
          return 0;
     }
     const allEpisodes = favorites.flatMap(character => character.episode);
     const uniqueEpisodes = new Set(allEpisodes);

     return uniqueEpisodes.size;
}

module.exports = {
    addFavorite,
    listFavorites,
    updateFavorite,
    removeFavorite,
    countEpisodesByFavorite,
    countTotalUniqueEpisodes
};