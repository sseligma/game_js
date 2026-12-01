export default class Location {
  constructor(game_id, world_id, map_id, x, y) {
    this.game_id = game_id;
    this.world_id = world_id;
    this.map_id = map_id;
    this.x = x;
    this.y = y;
  }

  static location_type = {
    '1': 'wall',
    '2': 'floor'
  };
  
}