const { Markup } = require("telegraf");
const { createGame } = require("../game/GameManager");

module.exports = (bot) => {
  bot.command("game", async (ctx) => {
    if (ctx.chat.type === "private") {
      return ctx.reply("❌ O'yin faqat guruhlarda yaratiladi.");
    }

    const game = createGame(ctx.chat.id, ctx.from.id);

    if (!game) {
      return ctx.reply("⚠️ Bu guruhda allaqachon o'yin mavjud.");
    }

    const message = await ctx.reply(
      `🥷🏻 Umbra Mafia

👤 Yaratgan:
${ctx.from.first_name}

👥 O'yinchilar: 0

👇 Qo'shilish uchun tugmani bosing.`,
      Markup.inlineKeyboard([
        [Markup.button.callback("➕ Qo'shilish", "join_game")],
        [Markup.button.callback("▶️ Boshlash", "start_game")],
      ])
    );

    game.messageId = message.message_id;
  });
};