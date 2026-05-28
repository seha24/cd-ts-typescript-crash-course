"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Circle_1 = require("./Circle");
const Rectangle_1 = require("./Rectangle");
//let shape1 = new Shape(10, 20); //Cannot create an instance of an abstract class.
let circle1 = new Circle_1.Circle(4, 5, 6);
let rect1 = new Rectangle_1.Rectangle(4, 5, 6, 8);
let shapes = [];
shapes.push(circle1);
shapes.push(rect1);
shapes.push(new Rectangle_1.Rectangle(45, 6, 7, 8));
shapes.push(new Circle_1.Circle(11, 45, 78));
for (const shapeElement of shapes) {
    console.log(shapeElement.getInfo());
    console.log(shapeElement.calculateArea());
    console.log();
}
