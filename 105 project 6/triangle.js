class Point {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    toString() {
        return `(${this.x}, ${this.y})`;
    }
}

class Line {
    constructor(startPoint, endPoint) {
        if (!(startPoint instanceof Point) || !(endPoint instanceof Point)) {
            throw new Error("Both parameters must be Point objects");
        }
        this.startPoint = startPoint;
        this.endPoint = endPoint;
    }

    getLength() {
        const dx = this.endPoint.x - this.startPoint.x;
        const dy = this.endPoint.y - this.startPoint.y;
        return Math.sqrt(dx * dx + dy * dy);
    }

    toString() {
        return `Line from ${this.startPoint.toString()} to ${this.endPoint.toString()}, Length: ${this.getLength().toFixed(2)}`;
    }
}

class Triangle {
    constructor(point1, point2, point3) {
        if (!(point1 instanceof Point) || !(point2 instanceof Point) || !(point3 instanceof Point)) {
            throw new Error("All parameters must be Point objects");
        }
        this.point1 = point1;
        this.point2 = point2;
        this.point3 = point3;
        
        this.side1 = new Line(point1, point2);
        this.side2 = new Line(point2, point3);
        this.side3 = new Line(point3, point1);
    }

    getSideLengths() {
        return {
            a: this.side1.getLength(),
            b: this.side2.getLength(),
            c: this.side3.getLength()
        };
    }

    isValid() {
        const { a, b, c } = this.getSideLengths();
        
        return (a + b > c) && (a + c > b) && (b + c > a);
    }

    getPerimeter() {
        if (!this.isValid()) {
            return NaN;
        }
        
        const { a, b, c } = this.getSideLengths();
        return a + b + c;
    }

    getArea() {
        if (!this.isValid()) {
            return NaN;
        }
        
        const x1 = this.point1.x;
        const y1 = this.point1.y;
        const x2 = this.point2.x;
        const y2 = this.point2.y;
        const x3 = this.point3.x;
        const y3 = this.point3.y;
        
        const area = 0.5 * Math.abs(x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2));
        return area;
    }

    getAreaHeron() {
        if (!this.isValid()) {
            return NaN;
        }
        
        const { a, b, c } = this.getSideLengths();
        const s = (a + b + c) / 2;
        const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
        return area;
    }

    toString() {
        const { a, b, c } = this.getSideLengths();
        const perimeter = this.getPerimeter();
        const area = this.getArea();
        const valid = this.isValid();
        
        return `Triangle:
  Points: ${this.point1.toString()}, ${this.point2.toString()}, ${this.point3.toString()}
  Side lengths: ${a.toFixed(2)}, ${b.toFixed(2)}, ${c.toFixed(2)}
  Valid: ${valid}
  Perimeter: ${isNaN(perimeter) ? 'NaN (Invalid triangle)' : perimeter.toFixed(2)}
  Area: ${isNaN(area) ? 'NaN (Invalid triangle)' : area.toFixed(2)}`;
    }
}

const point1 = new Point(0, 0);
const point2 = new Point(3, 0);
const point3 = new Point(0, 4);
const point4 = new Point(1, 1);
const point5 = new Point(2, 1);
const point6 = new Point(1.5, 2);

const line1 = new Line(point1, point2);
const line2 = new Line(point2, point3);
const line3 = new Line(point3, point1);

const triangle1 = new Triangle(point1, point2, point3);

const triangle2 = new Triangle(point4, point5, point6);

const invalidPoint1 = new Point(0, 0);
const invalidPoint2 = new Point(1, 0);
const invalidPoint3 = new Point(10, 0);
const invalidTriangle = new Triangle(invalidPoint1, invalidPoint2, invalidPoint3);

const invalidPoint4 = new Point(0, 0);
const invalidPoint5 = new Point(1, 0);
const invalidPoint6 = new Point(0, 0.1);
const invalidTriangle2 = new Triangle(invalidPoint4, invalidPoint5, invalidPoint6);

console.log("Triangle 1:");
console.log(`  Perimeter: ${triangle1.getPerimeter().toFixed(2)}`);
console.log(`  Area: ${triangle1.getArea().toFixed(2)}`);

console.log("\nTriangle 2:");
console.log(`  Perimeter: ${triangle2.getPerimeter().toFixed(2)}`);
console.log(`  Area: ${triangle2.getArea().toFixed(2)}`);