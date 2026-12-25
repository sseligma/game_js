import Bsp from './Bsp.js';
import LocationData from '../location/LocationData.js';
import GameObject from '../game_object/GameObject.js';

export default class Map {

  static defaultParams() {
    return {
      map_type: 'dungeon',
      map_algorithm: 'bsp',
      map_height: 80,
      map_width: 80,
      tile_height:16,
      tile_width: 16
    }
  }
 
  constructor(map_params) {
    this.id = crypto.randomUUID();
    this.map_params = map_params;
    this.max_x = this.map_params.map_width - 1;
    this.max_y = this.map_params.map_height - 1;
    this.tiles = [];
    switch (map_params.map_type) {
      case 'dungeon':
        switch (map_params.map_algorithm) {
          case 'bsp':
            let bsp_params = Bsp.defaultParams();
            bsp_params.map_height = map_params.map_height;
            bsp_params.map_width = map_params.map_width;
            let bsp = new Bsp(bsp_params);
            this.tiles = bsp.getTiles();
            this.rooms = bsp.rooms;
            this.corridors = bsp.corridors;
            this.mst = bsp.mst;
            this.corridorBuilder = bsp.corridorBuilder;
            break;
        }
        break; 
    }
    this.buildLocations();
    this.generateObjects();
  }

  buildLocations() {
    this.locations = [];
    for (var y = 0; y < this.tiles.length; y++) {
      this.locations[y] = [];
      for (var x = 0; x < this.tiles[y].length; x++) {
        let tile = this.tiles[y][x];
        let location_type = tile;
        this.locations[y][x] = new LocationData(tile,location_type);
      }
    }
  }

  getStartPosition() {
    let r = Math.floor(Math.random() * this.rooms.length);
    return this.rooms[r].getRandomPoint();
  }

  getRandomLocation() {
    switch(this.map_params.map_type) {
      case 'dungeon':
        switch(this.map_params.map_algorithm) {
          case 'bsp':
            let type = Math.random() > 0.10 ? 'room' : 'corridor';
            switch(type) {
              case 'room':
                let r = Math.floor(Math.random() * this.rooms.length);
                return this.rooms[r].getRandomPoint();
                break;
              case 'corridor':
                let c = Math.floor(Math.random() * this.corridorBuilder.corridors.length);
                let s = Math.floor(Math.random() * this.corridorBuilder.corridors[c].sections.length);
                return this.corridorBuilder.corridors[c].sections[s].getRandomPoint();
                break;
            }
            break;
        }
        break;
    }
    // this.locations[y][x] 
  }

  generateObjects() {
    console.log('Generate Objects');
    //gold
    let num_objects = this.rooms.length * 2;
    for(let i = 0; i < num_objects; i++) {
      let obj = new GameObject({type: 'gold',name: 'gold', quantity: Math.ceil(Math.random() * 100),tile:6});
      let point = this.getRandomLocation();
      this.locations[point.y][point.x].object_data[obj.id] = obj;
    } 

    // longsword
    num_objects = this.rooms.length;
    for(let i = 0; i < num_objects; i++) {
      let obj = new GameObject({type: 'longsword',name: 'longsword', quantity: 1,tile:7});
      let point = this.getRandomLocation();
      this.locations[point.y][point.x].object_data[obj.id] = obj;
    } 

  }

  static getObjectsAtLocation(location) {
    return game.worlds[location.world_id].maps[location.map_id].locations[location.y][location.x].object_data;
  }
}
