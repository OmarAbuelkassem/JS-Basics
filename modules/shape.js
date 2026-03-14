export class shape {
  constructor(name, sides, color) {
    this.name = name;
    this.sides = sides;
    this.color = color;
  }
  info() {
    console.log(
      `the name of the shape is ${this.name}, it has ${this.sides} sides and it's color is ${this.color}`,
    );
  }
}
