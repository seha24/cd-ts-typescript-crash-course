"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Rectangle = void 0;
const Shape_1 = require("./Shape");
class Rectangle extends Shape_1.Shape {
    _length;
    _width;
    constructor(x, y, _length, _width) {
        super(x, y);
        this._length = _length;
        this._width = _width;
    }
    get width() {
        return this._width;
    }
    set width(value) {
        this._width = value;
    }
    get height() {
        return this._length;
    }
    set height(value) {
        this._length = value;
    }
    getInfo() {
        return `${super.getInfo()}, width:${this._width}, length:${this._length}`;
    }
}
exports.Rectangle = Rectangle;
