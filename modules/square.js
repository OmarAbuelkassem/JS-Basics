import { shape } from "./shape.js";

export class square extends shape {
  #length;
  constructor(name, sides, color, length) {
    super(name, sides, color);
    this.#length = length;
  }
  get length() {
    return this.#length;
  }
  get area() {
    return this.#length * this.#length;
  }
  set length(value) {
    if (value <= 0) {
      console.log("length must be a positive number");
    } else {
      this.#length = value;
    }
  }
  static intro() {
    console.log(
      "A square is a regular quadrilateral. It has four straight sides of equal length and four equal angles. ",
    );
  }
}
