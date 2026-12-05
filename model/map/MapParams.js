
export default class MapParams {
    constructor(params) {
      this.map_type = params.map_type,
      this.map_algorithm = params.map_algorithm;
      this.map_height = parseInt(params.map_height);
      this.map_width = parseInt(params.map_width);
      this.tile_height = parseInt(params.tile_height);
      this.tile_width = parseInt(params.tile_width);
      this.split_chance = parseFloat(params.split_chance);
      this.split_range = parseFloat(params.split_range);
      this.fit_range = [parseFloat(params.fit_range[0]),parseFloat(params.fit_range[1])];
      this.end_condition = new EndCondition(params.end_condition.type,params.end_condition.value);
      this.min_room_height = 6;
      this.min_room_width = 6;
      this.min_room_area = 36;
      this.min_room_count = 4;
    }
  }
