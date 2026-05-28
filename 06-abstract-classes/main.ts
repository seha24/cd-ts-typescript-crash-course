import { Circle } from './Circle';
import { Rectangle } from './Rectangle';
import { Shape } from './Shape';

//let shape1 = new Shape(10, 20); //Cannot create an instance of an abstract class.
let circle1 = new Circle(4, 5, 6);
let rect1 = new Rectangle(4, 5, 6, 8);

let shapes: Shape[] = [];
shapes.push(circle1);
shapes.push(rect1);
shapes.push(new Rectangle(45, 6, 7, 8));
shapes.push(new Circle(11, 45, 78));

for (const shapeElement of shapes) {
  console.log(shapeElement.getInfo());
  console.log(shapeElement.calculateArea());
  console.log();
}
