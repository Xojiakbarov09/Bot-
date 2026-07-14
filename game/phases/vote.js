async function startVote(bot, game) {

    game.phase = "vote";

    await bot.telegram.sendMessage(
        game.chatId,
        `🗳 Ovoz berish boshlandi.`
    );

}

module.exports = {
    startVote
};