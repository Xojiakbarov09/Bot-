module.exports = (bot) => {
  bot.command("reload", (ctx) => {
    if (ctx.from.id != process.env.OWNER_ID) {
      return ctx.reply("❌ Siz admin emassiz.");
    }

    ctx.reply("♻️ Reload qilindi.");
  });
};