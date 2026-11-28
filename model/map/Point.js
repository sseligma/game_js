export default class Point {

  constructor(x,y) {
    this.x = x;
    this.y = y;
  }
  
  getDistance(point) {
    var distance = Math.sqrt(Math.pow(point.x - this.x, 2) + Math.pow(point.y - this.y, 2));
    return Math.abs(distance);
  }
  
  getData() {
    return {
      x: this.x,
      y: this.y,
    }
  }
}
  
//module.exports = Point