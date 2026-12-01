export default class LocationData {
  constructor(tile,location_type) {
    this.tile = tile;
    this.location_type = location_type;
    this.actor_data = {};
    this.object_data = {};
  }    
}