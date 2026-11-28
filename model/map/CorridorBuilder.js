import Corridor from './Corridor.js';

export default class CorridorBuilder {
  constructor(rooms, edges) {
    this.corridors = [];
    this.edges = edges;
    this.rooms = rooms;
    //console.log(this.edges);
  
    this.edges.map((edge, index) => {
      this.corridors.push(new Corridor(edge, this.rooms));
    });

  }
  
  getCorridors() {
    return this.corridors;
  }

  getData() {
    return this.corridors.map(function(item){
      return {
        type: item.type,
        sections: item.sections.map((s) => s.getData()),
      }
    });
  }
}