import Bsp from './Bsp.js';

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
            break;
        }
        break; 
    }
  }

  getStartPosition() {
    return this.rooms[0].p1;
  }
}
