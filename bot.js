require("dotenv").config();

const { Telegraf } = require("telegraf");

const bot = new Telegraf(process.env.BOT_TOKEN);

require("./commands/start")(bot);
require("./commands/game")(bot);
require("./commands/vsgame")(bot);
require("./commands/leave")(bot);
require("./commands/settings")(bot);
require("./commands/giveaway")(bot);
require("./commands/stop")(bot);
require("./commands/reload")(bot);
require("./handlers/callbacks")(bot);

bot.launch();

console.log("🤖 Shadow Mafia Bot ishga tushdi...");