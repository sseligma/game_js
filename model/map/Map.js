import Bsp from './Bsp.js';
import LocationData from '../location/LocationData.js';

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
}
