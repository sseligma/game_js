export default class Edge {

    constructor(p1,p2,side) {
      this.p1 = p1;
      this.p2 = p2;
      this.side = side;
    }
  
    getOverlap(edge) {
      var min;
      var max;
      var p1;
      var p2;
      // we only check overlap on parallel edges
      switch (this.side) {
        case 'top':
        case 'bottom':
          // check x overlap
          if (edge.side == 'left' || edge.side == 'right') {
            return null;
          }
          else {
            //to the left of edge
            if (this.p1.x < edge.p1.x) {
              if (this.p2.x > edge.p1.x) {
                max = Math.max(this.p1.x, edge.p1.x);
                min = Math.min(this.p2.x, edge.p2.x);
                return new OverlapRange('x',min, max);
              }
            }
            // to the right of edge
            else {
              if (this.p1.x < edge.p2.x) {
                max = Math.max(this.p1.x, edge.p1.x);
                min = Math.min(this.p2.x, edge.p2.x);
                return new OverlapRange('x',min, max);
              }
            }
          }
          break;
        case 'right':
        case 'left':
          //console.log(edge);
          //check y overlap
          if (edge.side == 'top' || edge.side == 'bottom') {
            return null;
          }
          else {
            //above edge
            //console.log('above');
            if (this.p1.y < edge.p1.y) {
              if (this.p2.y > edge.p1.y) {
                max = Math.max(this.p1.y, edge.p1.y);
                min = Math.min(this.p2.y, edge.p2.y);
                return new OverlapRange('y',min, max);
              }
              else {
               // console.log('no above overlap')
              }
            }
            // below edge
            else {
              //console.log('below');
              if (this.p1.y < edge.p2.y) {
                max = Math.max(this.p1.y, edge.p1.y);
                min = Math.min(this.p2.y, edge.p2.y);
                return new OverlapRange('y',min, max);
  
              }
              else {
                //console.log('no below overlap')
              }
            }
          }
          break;
        break;
      }
    }
  
    getShortestDistance(edge) {
      var shortest_distance;
      var distance;
    
      // P1 -> P1: Assume distance between first points on both edges is the shortest distance.
      distance = this.p1.getDistance(edge.p1);
      shortest_distance = distance;
  
      // P1 -> P2
      distance = this.p1.getDistance(edge.p2);
      if (distance < shortest_distance) {
        shortest_distance = distance;
      }
  
      // P2 -> P1
      distance = this.p2.getDistance(edge.p1);
      if (distance < shortest_distance) {
        shortest_distance = distance;
      }
  
      // P2 -> P2
      distance = this.p2.getDistance(edge.p2);
      if (distance < shortest_distance) {
        shortest_distance = distance;
      }
  
      return Math.abs(shortest_distance);
    }
  }
  
  //module.exports = Edge