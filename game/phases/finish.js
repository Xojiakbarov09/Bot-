async function finishGame(bot, game, winner) {

    game.phase = "finish";

    await bot.telegram.sendMessage(
        game.chatId,
        `🏆 O'yin tugadi!

G'olib:

${winner}`
    );

}

module.exports = {
    finishGame
};