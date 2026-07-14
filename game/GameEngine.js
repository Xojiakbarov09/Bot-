const { assignRoles } = require("./RoleManager");
const { startNight } = require("./phases/Night");

async function startGame(bot, game) {
  game.status = "playing";
  game.day = 1;
  game.phase = "night";

  assignRoles(game);

  for (const player of game.players) {
    try {
      await bot.telegram.sendMessage(
        player.id,
        `🎭 Sizning rolingiz: ${player.role}`
      );
    } catch (err) {
      console.log(err);
    }
  }

  await startNight(bot, game);
}

module.exports = {
  startGame,
};