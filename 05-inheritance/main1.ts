import { Circle } from './Circle';
import { Rectangle } from './Rectangle';
import { Shape } from './Shape';

let shape1 = new Shape(10, 20);
console.log(shape1);
console.log(shape1.getInfo());

let circle1 = new Circle(4, 5, 6);
console.log(circle1);
console.log(circle1.getInfo());

let rect1 = new Rectangle(4, 5, 6, 8);
console.log(rect1);
console.log(rect1.getInfo());
