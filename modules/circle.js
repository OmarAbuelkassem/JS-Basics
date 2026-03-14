import { shape } from "./shape.js";

export class circle extends shape {
  #radius;
  constructor(name, sides, color, radius) {
    super(name, sides, color);
    this.#radius = radius;
  }
  get radius() {
    return this.#radius;
  }
  get area() {
    return this.#radius * this.#radius * 3.14;
  }
  set radius(value) {
    if (value <= 0) {
      console.log("radius must be a positive number");
    } else {
      this.#radius = value;
    }
  }
  static intro() {
    console.log(
      "A circle is a shape consisting of all points in a plane that are at a given distance from a given point, the centre.",
    );
  }
}
