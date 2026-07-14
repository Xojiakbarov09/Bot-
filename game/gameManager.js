const games = new Map();
const Player = require("../models/Player");

const game = {
  chatId,
  ownerId,

  status: "waiting",

  phase: "waiting",

  day: 0,

  players: [],

  votes: [],

  actions: [],

  deadPlayers: [],

  winner: null,

  settings: {},

  messageId: null,
};

function createGame(chatId, ownerId) {
  if (games.has(chatId)) {
    return null;
  }

  const game = {
    chatId,
    ownerId,
    status: "waiting",
    players: [],
    messageId: null,
  };

  games.set(chatId, game);

  return game;
}

function getGame(chatId) {
  return games.get(chatId);
}

function deleteGame(chatId) {
  games.delete(chatId);
}
function addPlayer(chatId, user) {

    const game = games.get(chatId);

    if (!game)
        return false;

    if (game.players.find(p => p.id === user.id))
        return false;

    game.players.push(new Player(user));

    return true;

}

module.exports = {

    createGame,
    getGame,
    deleteGame,
    addPlayer

};