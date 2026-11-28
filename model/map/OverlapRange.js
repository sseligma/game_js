export default class OverlapRange {
  constructor(type, min, max) {
    this.type = type; // 'x' or 'y'
    this.min = min;
    this.max = max;
    this.amount = Math.abs(max - min);
  }
}