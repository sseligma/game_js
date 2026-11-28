import Map from './../map/Map.js';

export default class World {
 
  constructor() {
    this.id = crypto.randomUUID();
    this.maps = {};
    let map = new Map(Map.defaultParams());
    console.log(map);
    this.maps[map.id] = map;
  }
}