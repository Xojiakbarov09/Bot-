const { getRoles } = require("./Roles");

function assignRoles(game) {
  const roles = [...getRoles(game.players.length)];

  // Rollarni aralashtirish
  for (let i = roles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [roles[i], roles[j]] = [roles[j], roles[i]];
  }

  game.players.forEach((player, index) => {
    player.role = roles[index];
    player.alive = true;
    player.effects = {};
  });

  return game.players;
}

module.exports = {
  assignRoles,
};