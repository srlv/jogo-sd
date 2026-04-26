let players = [];
let bombHolder = null;

export function handleEvent(event) {
  if (event.type === "JOIN") {
    if (!players.includes(event.name)) {
      players.push(event.name);
      if (!bombHolder) bombHolder = event.name;
    }
  }

  if (event.type === "PASS") {
    const index = players.indexOf(bombHolder);
    bombHolder = players[(index + 1) % players.length];
  }
}

export function getState() {
  return { players, bombHolder };
}