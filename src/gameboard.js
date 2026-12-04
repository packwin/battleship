export class Gameboard {
  constructor() {
    this.ships = [];
  }

  addShip(ship, coordinate, horizontal) {
    // coordinate is the top/left starting point, depending on direction parameter
    let coords = [coordinate];

    // when we are building the coordinates, check each iteration if the current coordinate is outside of the board (10 x 10)
    for (let i = 0; i < ship.length; i++) {
      const newX = horizontal ? coordinate[0] + 1 : coordinate[0];
      const newY = horizontal ? coordinate[0] : coordinate[0] - 1;

      if (newX > 9 || newY > 9) {
        console.log(`Battleship cannot fit at ${coordinate} coordinate!`);
        return false;
      }

      coords.push([newX, newY]);
    }

    // first check if there exists a ship that overlaps that coordinate first)
    this.ships.forEach((ship) => {
      if (ship.coordinates.some((coord) => coords.includes(coord))) {
        console.log(`Battleship already exists at ${coordinate} coordinate!`);
        return false;
      }
    });

    // then if the space is free, add the ship
    this.ships.push({ data: ship, coordinates: coords });
    return true;
  }

  receiveAttack(coordinate) {
    this.ships.forEach((ship) => {
      if (ship.coordinates.includes(coordinate)) {
        console.log("Hit!");
      } else {
        console.log("Miss...");
      }
    });
  }
}
