import EndCondition from './EndCondition.js';
import Point from './Point.js';
import Rec from './Rec.js';
import Mst from './Mst.js';
import CorridorBuilder from './CorridorBuilder.js';

export default class Bsp {

  static defaultParams() {
    return {
      map_type: 'dungeon',
      map_algorithm: 'bsp',
      map_height: 80,
      map_width: 80,
      tile_height:16,
      tile_width: 16,
      split_chance: 0.75,
      split_range: 0.6,
      fit_range: [0.5,1],
      end_condition: new EndCondition('min_area',100),
      min_room_height: 10,
      min_room_width: 10,
      min_room_area: 100,
      min_room_count: 4
    }
  }
 
  constructor(map_params) {
    this.map_params = map_params;
    this.rooms = [];
    while (this.rooms.length < this.map_params.min_room_count) {
      this.container = new Rec(new Point(0,0), new Point(this.map_params.map_width,this.map_params.map_height));
      this.index = 0;
      this.container.id = 0;
      this.nodes = [];
      this.stack = [];
      this.rooms = [];
      this.build();    
    }
  }

  build() {
    console.log(this.map_params);
    this.stack.push(this.container); 
    let end_condition_met = false;
    let rec;
    let parts;
    let passes = 0;

    while(this.stack.length > 0 &&  !end_condition_met  && passes < 100) {
      rec = this.stack.pop();
      if (rec.getArea() < this.map_params.min_room_area) {
        end_condition_met = true;
      }
      if (this.splitCheck(rec)) {
        console.log('split ');
        parts = rec.divide(rec.getDivideOrientation(),this.getSplitPercent());
        this.index++;
        parts[0].id = this.index;
        //console.log(parts[0].id + ' parent is ' + parts[0].parent);
        this.index++;
        parts[1].id = this.index;
        //console.log(parts[1].id + ' parent is ' + parts[1].parent);
        this.stack.push(...parts); 
      }
      else {
        this.nodes.push(rec);
      }
      passes++;
    }

    // build rooms
    console.log(this.nodes.length + ' nodes before build rooms');
    for (let i = 0; i < this.nodes.length; i++) {
       let room = this.nodes[i].fitRoom(this.map_params);
       if (room) {
         this.rooms.push(room);
       }
    }
    console.log(this.rooms.length + ' rooms after build rooms');

    console.log('min room count = ' + this.map_params.min_room_count );
    if (this.rooms.length >= this.map_params.min_room_count) {
      this.buildMst();
      this.buildCorridors();
    }
  }

  getSplitPercent() {
    var p = ((0.5) - (this.map_params.split_range/2)) + (Math.random() * this.map_params.split_range);
    return p;
  }
    

  getSplitChance(rec) {
    let chance_map = [
      {min_mult: 0, max_mult: 1, chance: 0},
      {min_mult: 1, max_mult: 2, chance: 0.1},
      {min_mult: 2, max_mult: 4, chance: 0.25},
      {min_mult: 4, max_mult: 8, chance: 0.5},
      {min_mult: 8, max_mult: 16, chance: 0.75},
      {min_mult: 16, max_mult: 32, chance: 0.8},
      {min_mult: 32, max_mult: 64, chance: 0.95},
      {min_mult: 64, max_mult: 128, chance: 1},
    ];

    const area = rec.getArea();
    const multiple = area / this.map_params.min_room_area;
    for (var i = 0; i < chance_map.length; i++) {
      if (multiple >= chance_map[i].min_mult && multiple < chance_map[i].max_mult) {
        return chance_map[i].chance;
      }
    }

    return 1;
  }

  splitCheck(rec) {
    return Math.random() < this.getSplitChance(rec);
  } 

  sortRooms() {
    this.rooms.sort(function compareFunction(a, b) {
      // First sort by x coord
      if (a.p1.x > b.p1.x) {
        return 1;
      }
      if (a.p1.x < b.p1.x) {
        return -1;
      }
      // If two rooms share same p1.x, sort by p1.y
      if (a.p1.y > b.p1.y) {
        return 1;
      }
      if (a.p1.y < b.p1.y) {
        return -1;
      }
    })
  }
  
  buildMst() {
    this.mst = new Mst(this.rooms);
  }

  buildCorridors() {
    this.corridorBuilder = new CorridorBuilder(this.rooms, this.mst.mst_edges);
  }

  renderRec(rec) {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d'); 
    const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'); 
    const tile_width = this.map_params.tile_width;
    const tile_height = this.map_params.tile_height;

    ctx.fillStyle = randomColor;
    ctx.fillRect(rec.p1.x * tile_width, rec.p1.y * tile_height, rec.width * tile_width, rec.height * tile_height); // x, y, width, height

    ctx.font = "bold 30px Arial"; // Style, size, and family
    ctx.fillStyle = "#000000";     // Text color
    ctx.fillText(rec.id + '-' + rec.parent, rec.center.x * 16, rec.center.y * 16);
  }

  renderRooms() {
    for (let i = 0; i < this.rooms.length; i++) {
      this.renderRec(this.rooms[i]);
    }
  }

  renderCorridors() {
    for (let i = 0; i < this.corridorBuilder.corridors.length; i++) {
      let corridor = this.corridorBuilder.corridors[i];
      for (let s = 0; s < corridor.sections.length; s++) {
        this.renderRec(corridor.sections[s]);
      }
    }
  }

  renderNodes() {
    for (let i = 0; i < this.nodes.length; i++) {
      this.renderRec(this.nodes[i]);
    }
  }

    getTiles() {
      var tiles = []; 
      var row = [];
      var x;
      var y;
      var r;
      var c;
      var rec;
      var corridor;
      var s;
      for (y = 0; y < this.map_params.map_height; y++) {
        row = [];
        for (x = 0; x < this.map_params.map_width; x++) {
          row[x] = 1;
        }
        tiles[y] = row;
      }

      // convert rooms
      for (r = 0; r < this.rooms.length; r++) {
        rec = this.rooms[r];
        //console.log(rec);
        for(y = rec.p1.y; y < rec.p2.y; y++) {
          for(x = rec.p1.x; x < rec.p2.x; x++) {
            tiles[y][x] = 2;
          }
        }        
      }

      // convert corridors
      for(c = 0; c < this.corridorBuilder.getData().length; c++) {
        corridor = this.corridorBuilder.getData()[c];
        for(s = 0; s < corridor.sections.length; s++) {
          rec = corridor.sections[s];
          for(y = rec.p1.y; y < rec.p2.y; y++) {
            for(x = rec.p1.x; x < rec.p2.x; x++) {
              tiles[y][x] = 4;
            }
          }        
        } 
      }

      return tiles;
    }

    getData() {
      let data =  {
        'rooms': this.rooms.map((item) => item.getData()),
        'corridors': this.corridorBuilder.getData(),
        'tiles': this.getTiles(),
      };

      return data;
    }
  


}