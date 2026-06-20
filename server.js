// --------------------
// TEAM OBJECT
// Author: Abdul Hakeem
// Submitted to: Mr Pamir Khan
// --------------------


const team = {
  // --------------------
  // DATA STORAGE
  // --------------------
  _players: [
    {
      firstName: "Hakeem",
      lastName: "Khan",
      age: 39
    },
    {
      firstName: "Rahim",
      lastName: "Khan",
      age: 36
    },
    {
      firstName: "Subhan",
      lastName: "khan",
      age: 35
    }
  ],

  _games: [
    {
      opponent: "Lakers",
      teamPoints: 102,
      opponentPoints: 99
    },
    {
      opponent: "quettaBB",
      teamPoints: 110,
      opponentPoints: 108
    },
    {
      opponent: "Heat",
      teamPoints: 95,
      opponentPoints: 97
    }
  ],

  // --------------------
  // GETTER: Players
  // --------------------
  get players() {
    return this._players;
  },

  // --------------------
  // GETTER: Games
  // --------------------
  get games() {
    return this._games;
  },

  // --------------------
  // ADD PLAYER METHOD
  // --------------------
  addPlayer(newFirstName, newLastName, newAge) {
    const player = {
      firstName: newFirstName,
      lastName: newLastName,
      age: newAge
    };

    this._players.push(player);
  },

  // --------------------
  // ADD GAME METHOD
  // --------------------
  addGame(newOpponent, newTeamPoints, newOpponentPoints) {
    const game = {
      opponent: newOpponent,
      teamPoints: newTeamPoints,
      opponentPoints: newOpponentPoints
    };

    this._games.push(game);
  }
};

// --------------------
// ADD NEW PLAYER
// --------------------
team.addPlayer("Bugs", "Bunny", 76);

// Check players
console.log("Players:", team.players);

// --------------------
// ADD NEW GAME
// --------------------
team.addGame("Titans", 100, 98);

// Check games
console.log("Games:", team.games);