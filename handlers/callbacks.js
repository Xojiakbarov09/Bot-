const { getRoles } = require("../game/Roles");
const { startNight } = require("../game/Night");
const { getGame, addPlayer } = require("../game/GameManager");
const { nightTimer } = require("../game/system/TimerSystem");
const { assignRoles } = require("../game/RoleManager");
const { startGame } = require("../game/GameEngine");

module.exports = (bot) => {
  bot.action("join_game", async (ctx) => {
    const game = getGame(ctx.chat.id);

    if (!game) {
      return ctx.answerCbQuery("O'yin topilmadi!");
    }

    const player = game.players.find((p) => p.id === ctx.from.id);

    if (player) {
      return ctx.answerCbQuery("Siz allaqachon qo'shilgansiz.");
    }

  const success = addPlayer(ctx.chat.id, ctx.from);

if (!success)
    return ctx.answerCbQuery("Siz allaqachon qo'shilgansiz.");

    await ctx.editMessageText(
`🎭 Shadow Mafia

👤 Yaratgan: ${ctx.from.first_name}

👥 O'yinchilar (${game.players.length})

${game.players.map((p, i) => `${i + 1}. ${p.name}`).join("\n")}

👇 Qo'shilish uchun tugmani bosing.`,
      {
        reply_markup: {
          inline_keyboard: [
            [{ text: "➕ Qo'shilish", callback_data: "join_game" }],
            [{ text: "▶️ Boshlash", callback_data: "start_game" }],
          ],
        },
      }
    );

    ctx.answerCbQuery("Siz o'yinga qo'shildingiz!");
    bot.action("start_game", async (ctx) => {

    const game = getGame(ctx.chat.id);

    if (!game)
        return ctx.answerCbQuery();

    if (ctx.from.id !== game.ownerId)
        return ctx.answerCbQuery("Faqat o'yin yaratuvchisi boshlay oladi!");

    if (game.players.length < 5)
        return ctx.answerCbQuery("Kamida 5 ta o'yinchi kerak!");

    const roles = getRoles(game.players.length);

    roles.sort(() => Math.random() - 0.5);

    for (let i = 0; i < game.players.length; i++) {

        game.players[i].role = roles[i];

        try {

            await ctx.telegram.sendMessage(

                game.players[i].id,

                `🎭 Sizning rolingiz:

${roles[i]}`

            );

        } catch {

            await ctx.reply(`${game.players[i].name} botga /start yozmagan.`);
            return;
        }

    }

    game.status = "playing";

await ctx.editMessageText(
  `🎮 O'yin boshlandi!\n\n👥 ${game.players.length} ta o'yinchi`
);

await startNight(bot, game);
nightTimer(bot, game);
assignRoles(game);
await startGame(bot, game);

});

  });
};