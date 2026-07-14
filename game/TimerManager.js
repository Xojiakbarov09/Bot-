const timers = new Map();

function createTimer(chatId, callback, ms) {
  clearTimer(chatId);

  const timer = setTimeout(callback, ms);

  timers.set(chatId, timer);
}

function clearTimer(chatId) {
  if (timers.has(chatId)) {
    clearTimeout(timers.get(chatId));
    timers.delete(chatId);
  }
}

module.exports = {
  createTimer,
  clearTimer,
};