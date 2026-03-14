import * as classes from "./modules/index.js";

classes.circle.intro();
classes.square.intro();
classes.rectangle.intro();

const empty = new classes.shape("blue print", "zero", "unspecified");
empty.info();

const circle = new classes.circle("round", 0, "Red", 10);
circle.info();
console.log(circle.area);

const square = new classes.square("frame", 4, "Grey", 10);
square.info();
console.log(square.area);

const rectangle = new classes.rectangle("cover", 4, "blue", 8, 6);
rectangle.info();
console.log(rectangle.area);
