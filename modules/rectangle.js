import { shape } from "./shape.js";

export class rectangle extends shape {
  #length;
  #width;
  constructor(name, sides, color, length, width) {
    super(name, sides, color);
    this.#length = length;
    this.#width = width;
  }
  get length() {
    return this.#length;
  }
  get width() {
    return this.#width;
  }
  get area() {
    return this.#length * this.#width;
  }
  set length(value) {
    if (value <= 0) {
      console.log("length must be a positive number");
    } else {
      this.#length = value;
    }
  }
  set width(value) {
    if (value <= 0) {
      console.log("length must be a positive number");
    } else {
      this.#width = value;
    }
  }
  static intro() {
    console.log(
      "A rectangle is a rectilinear convex polygon or a quadrilateral with four right angles. ",
    );
  }
}
