const { startDay } = require("../phases/Day");
const { startVote } = require("../phases/Vote");

async function nightTimer(bot, game) {

    setTimeout(async () => {

        await startDay(bot, game);

        setTimeout(async () => {

            await startVote(bot, game);

        }, 60000);

    }, 30000);

}

module.exports = {
    nightTimer
};