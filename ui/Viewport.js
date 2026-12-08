
import Point from '../model/map/Point.js';
import Rec from '../model/map/Rec.js';
export default class Viewport {
  
  constructor(game) {

    this.player = game.actors[game.player_id];
    this.tile_width
    let map_params =  game.worlds[game.world_id].maps[game.map_id].map_params;
    //this.tiles = game.worlds[game.world_id].maps[game.map_id].tiles;
    this.locations = game.worlds[game.world_id].maps[game.map_id].locations;
    this.tile_height = map_params.tile_height;
    this.tile_width = map_params.tile_width;
    this.tileset_tiles_wide = 7;
    this.height = canvas.height / this.tile_height;
    this.width = canvas.width / this.tile_width; 
    this.map_width = map_params.map_width;
    this.map_height = map_params.map_height;
    this.camera = new Rec(new Point(0,0), new Point(this.width - 1, this.height - 1));
  }
  /*
  constructor(params) {
    this.game_data = params.game_data;
    this.map_data = this.game_data.map_data;
    this.map_width = this.map_data.map_params.map_width;
    this.map_height = this.map_data.map_params.map_height;
    this.tile_height = this.map_data.map_params.tile_height;
    this.tile_width = this.map_data.map_params.tile_width;
    this.tileset_tiles_wide = this.game_data.tileset.width / this.tile_width;
    this.tileset_tiles_high = this.game_data.tileset.height / this.tile_height;
    this.player_id = this.game_data.character.id;

    this.height = $('canvas').attr('height') / this.tile_height; //num tiles height
    this.width = $('canvas').attr('width') / this.tile_width; // num tiles wide
    this.camera = new Rec(new Point(0,0), new Point(this.width - 1, this.height - 1));
  }
  */
  positionCamera() {
    var x1;
    var y1;
    var x2;
    var y2;

    var x_center_range = [
      Math.floor(this.width / 2),
      this.map_width - Math.floor(this.width / 2) - 1,
    ];

    var y_center_range = [
      Math.floor(this.height / 2),
      this.map_height - Math.floor(this.height / 2) - 1,
    ];

    if (this.player.location.x <= x_center_range[0]) {
      x1 = 0;
      x2 = this.width - 1;
    }
    else if (this.player.location.x > x_center_range[0] && this.player.location.x <= x_center_range[1]) {
      x1 = this.player.location.x - (Math.floor(this.width /2)) - 1;
      x2 = x1 + this.width;
    }
    else {
      x1 = this.map_width - 1 - this.width;
      x2 = this.map_width - 1;
    }    
  
    if (this.player.location.y <= y_center_range[0]) {
      y1 = 0;
      y2 = this.height - 1;
    }
    else if (this.player.location.y > y_center_range[0] && this.player.location.y <= y_center_range[1]) {
      y1 = this.player.location.y - (Math.floor(this.height /2)) - 1;
      y2 = y1 + this.height;
    }
    else {
      y1 = this.map_height - 1 - this.height;
      y2 = this.map_height - 1;
    }    

    this.camera = new Rec(new Point(x1,y1),new Point(x2,y2));
    console.log(this.camera);
    console.log(this.player.location);

  }

  drawTile(x,y,offset_x,offset_y,tile) {
    var sx;
    var sy;
    var dx;
    var dy;

    // get sx and sy using tile index and tileset dimensions
    let gx = (tile - 1) % this.tileset_tiles_wide;
    let gy = Math.floor( (tile - 1) / this.tileset_tiles_wide);
    
    sx = gx  * this.tile_width;
    sy = gy * this.tile_height; 
    dx = ( (x - offset_x) * this.tile_width);
    dy = ( (y - offset_y) * this.tile_height); 
    if (tile == 6) {
      console.log(sx);
      console.log(sy);
      console.log(dx);
      console.log(dy);
    }
    context.drawImage(tileset, sx, sy, 16, 16, dx, dy, this.tile_width, this.tile_height);
  }

  render() {
    this.positionCamera();
    var offset_x = this.camera.p1.x;
    var offset_y = this.camera.p1.y;
    var sx;
    var sy;
    var dx;
    var dy;
    var tile;
    var object_keys;
    for (var y = this.camera.p1.y; y <= this.camera.p2.y; y++) {
      for (var x = this.camera.p1.x; x <= this.camera.p2.x; x++) {
        try {
          tile = this.locations[y][x].tile;
          this.drawTile(x,y,offset_x,offset_y,tile);

          // render objects at this location
          Object.keys(this.locations[y][x].object_data).forEach((key) => {
            this.drawTile(x,y,offset_x,offset_y,this.locations[y][x].object_data[key].tile);
          });
        }
        catch (e) {
          console.log('error finding tile at x = ' + x + ' y = ' + y);
        }
        // render objects
      }
    }

    // render objects and actors
    let actor_keys = Object.keys(game.actors);
    //console.log(actor_keys);
    /*
    let actor_key = null;
    let actor_x = null;
    let actor_y = null;
    let actor_tile = null;
    let game_object = null;

    // render game objects before actors so that actors are displayed over them
    let object_keys = Object.keys(GameData.object_data);
    let object_key = null;
    for (var i = 0; i < object_keys.length; i++) {
      object_key = object_keys[i];
      game_object = GameData.object_data[object_key];
      this.drawTile(game_object.x, game_object.y, offset_x, offset_y, game_object.tile);
    }
    */
    // render actors
    for (var i = 0; i < actor_keys.length; i++) {
      let actor_id = actor_keys[i];
      let actor = game.actors[actor_id];
      this.drawTile(actor.location.x, actor.location.y, offset_x,offset_y, actor.tile);
    }
  }
  
}