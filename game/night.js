async function startNight(bot, game) {
  game.phase = "night";

  await bot.telegram.sendMessage(
    game.chatId,
    "🌙 Tun tushdi.\n\nMaxsus rollar o'z harakatini amalga oshirsin."
  );

  // Keyinchalik shu yerda:
  // Mafia tanlaydi
  // Doctor davolaydi
  // Detective tekshiradi
}

module.exports = {
  startNight,
};