function getRoles(count) {
  const roles = {
    5: [
      "Mafia",
      "Doctor",
      "Detective",
      "Citizen",
      "Citizen",
    ],

    6: [
      "Mafia",
      "Doctor",
      "Detective",
      "Citizen",
      "Citizen",
      "Citizen",
    ],

    7: [
      "Mafia",
      "Mafia",
      "Doctor",
      "Detective",
      "Citizen",
      "Citizen",
      "Citizen",
    ],
  };

  return roles[count] || [];
}

module.exports = {
  getRoles,
};