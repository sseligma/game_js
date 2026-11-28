 export default class MstEdge {
   constructor(source, destination, edge_obj) {
     this.source = source;
     this.destination = destination;
     this.edge_obj = edge_obj;
     this.weight = edge_obj.distance;
     this.edge_key = source < destination ? String(source) + '_' + String(destination) :  String(destination) + '_' + String(source); 
   }
 }
 
