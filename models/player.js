class Player {
  constructor(user) {
    this.id = user.id;
    this.name = user.first_name;
    this.username = user.username || "";

    this.role = null;

    this.alive = true;

    this.vote = null;

    this.action = null;

    this.protected = false;

    this.silenced = false;

    this.team = null;
  }
}

module.exports = Player;