import World from './../world/World.js';
import Actor from './../game_object/Actor.js';
import Character from './../game_object/Character.js';
import Location from './../location/Location.js';

export default class Game {
  constructor() {
    this.id = crypto.randomUUID();
    this.worlds = {};
    let world = new World();
    this.worlds[world.id] = world;
    this.actors = {};
    let player = new Character();
    console.log(player);
    player.tile = 3;
    this.actors[player.id] = player;
    this.player_id = player.id;
    this.player = this.actors[player.id];
    this.world_id = Object.keys(this.worlds)[0];
    this.map_id = Object.keys(this.worlds[this.world_id].maps)[0];
    this.map = this.worlds[this.world_id].maps[this.map_id];
    let start_position = this.worlds[this.world_id].maps[this.map_id].getStartPosition(); 
    let start_location = new Location(this.id, this.world_id, this.map_id, start_position.x, start_position.y);
    this.actors[this.player_id].location = start_location;
  }
}