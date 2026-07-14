async function startNight(bot, game) {

    game.phase = "night";

    await bot.telegram.sendMessage(
        game.chatId,
        `🌙 Tun tushdi!

🔪 Mafia uyg'onsin.
💉 Doctor uyg'onsin.
🕵 Detective uyg'onsin.`
    );

}

module.exports = {
    startNight
};