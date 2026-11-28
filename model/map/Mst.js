import UnionFind from './UnionFind.js';
import MstEdge from './MstEdge.js';

export default class Mst {

  constructor(rooms) {
    this.rooms = rooms;
    this.corridors = [];
    this.edges = [];
    this.sorted_edges = [];
    this.edge_keys = {};
  
    this.mst_edges = [];
  
    this.elements = [];
    for (var i = 0; i < this.rooms.length; i++) {
      this.elements.push(i);
    }
    this.uf = new UnionFind(this.elements);
  
    // Build list of possible edges
    for (var i = 0; i < this.rooms.length; i++) {
      for (var j = 1; j < this.rooms.length; j++) { 
        if (i != j) {
          var edge_key = i < j ? String(i) + '_' + String(j) :  String(j) + '_' + String(i);      
          //console.log('edge key = ' + edge_key);    
          if (this.edge_keys[edge_key] == undefined) {
            //console.log(edge_key + ' is undefined');
            this.edge_keys[edge_key] = true;
            this.edges.push(new MstEdge(edge_key.split('_')[0], edge_key.split('_')[1], this.rooms[i].getShortestDistance(this.rooms[j], true)));
          }
        }
      }
    }
    console.log(this.edges);
  
    // sort edges by length
    this.sorted_edges = this.edges.toSorted(function(a,b) {
      if (a.weight == b.weight) {
        if (a.source > b.source) {
          return 1
        }
        else {
          return -1;
        }
      }
      else if (a.weight > b.weight) {
        return 1;
      }
      else {
       return -1;
      }
    });
   
    var num_elements = this.elements.length;
    //console.log('num elements = ' + this.elements.length);
  
    let pass = 1;
    //console.log(this.sorted_edges[0]);
    this.sorted_edges.map((edge) => {
    //console.log('source = ' + edge.source + ' destination = ' + edge.destination + ' weight = ' + edge.weight);
  });
  
    
  while (this.elements.length > 0) {
    this.sorted_edges.map((edge) => {
      if (!this.uf.connected(edge.source, edge.destination)) {
      //console.log('not connected: ' + edge.source + ' - ' +  edge.destination);
        this.mst_edges.push(edge);
        this.uf.union(edge.source, edge.destination);
        this.elements.splice(this.elements.indexOf(edge.source),1);
        //console.log('remove edge ' + edge.source);
        this.elements.splice(this.elements.indexOf(edge.destination),1);
        //console.log('remove edge ' + edge.destination);
        //this.edges.splice(i, 1);
      }
  
    });
  }
  
  for (var i = 0; i < this.mst_edges.length; i++) {
    var start = this.rooms[this.mst_edges[i].source].center;
    var end = this.rooms[this.mst_edges[i].destination].center;
  
    //ctx.beginPath(); // Start a new path
    //ctx.strokeStyle = "blue";
    //ctx.moveTo(start.x * 16, start.y * 16);
    //ctx.lineTo(end.x * 16, end.y * 16);
    //ctx.stroke(); // Render the path
  }
  
  //console.log(this.mst_edges);
  //console.log(this.edges);
}
  
}

