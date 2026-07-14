const actions = new Map();

function setAction(playerId, action) {
  actions.set(playerId, action);
}

function getAction(playerId) {
  return actions.get(playerId);
}

function clearActions() {
  actions.clear();
}

module.exports = {
  setAction,
  getAction,
  clearActions,
};