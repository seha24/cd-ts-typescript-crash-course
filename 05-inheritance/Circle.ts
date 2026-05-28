import { Shape } from './Shape';

export class Circle extends Shape {
  constructor(
    x1: number,
    y1: number,
    private _radius: number,
  ) {
    super(x1, y1);
  }

  public get radius(): number {
    return this._radius;
  }
  public set radius(value: number) {
    this._radius = value;
  }

  public getInfo(): string {
    return `${super.getInfo()}, ${this._radius}`;
  }
}
