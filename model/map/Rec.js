import Point from './Point.js';
import Edge from './Edge.js';
import OverlapRange from './OverlapRange.js';

export default class Rec {
  
   constructor(p1,p2) {
      this.p1 = p1;
      this.p2 = p2;
      // make sure points are sorted left to right, top to bottom
      if (p1.x > p2.x) {
        let p1x = p2.x;
        let p1y = p2.y;
        let p2x = p1.x;
        let p2y = p1.y;
        p1.x = p1x;
        p1.y = p1y;
        p2.x = p2x;
        p2.y = p2y; 
        console.log("SWAP POINTS");
      }
      this.width = this.p2.x - this.p1.x;
      this.height = this.p2.y - this.p1.y;
      this.setCenter();
      this.edge = {
        'top': new Edge(new Point(this.p1.x, this.p1.y), new Point(this.p2.x, this.p1.y), 'top'),
        'right': new Edge(new Point(this.p2.x, this.p1.y), new Point(this.p2.x, this.p2.y), 'right'),
        'bottom': new Edge(new Point(this.p1.x, this.p2.y), new Point(this.p2.x, this.p2.y), 'bottom'),
        'left': new Edge(new Point(this.p1.x, this.p1.y), new Point(this.p1.x, this.p2.y), 'left'),
      };
      this.vertex = {
        'top_left': new Point(p1.x, p1.y),
        'top_right': new Point(p2.x, p1.y),
        'bottom_right': new Point(p2.x, p2.y),
        'bottom_left': new Point(p1.x, p2.y),
      },
      this.color;
      this.id;
      this.parent;
    }
  
    getWidth() {
      return this.p2.x - this.p1.x;
    }
  
    getHeight() {
      return this.p2.y - this.p1.y;
    }
  
    getArea() {
      return (this.p2.x - this.p1.x) * (this.p2.y - this.p1.y);
    }
    
    setCenter() {
      this.center = new Point( Math.ceil((this.p1.x + this.p2.x)/2),Math.ceil((this.p1.y + this.p2.y)/2) );
    }

    /* get position of target rec relative to this rec */
    getRelativePosition(rec) {
      //console.log(rec);
      var left = rec.p2.x  <= this.p1.x;
      var right = this.p2.x <= rec.p1.x;
      var bottom = rec.p1.y >= this.p2.y;
      var top = this.p1.y  >= rec.p2.y;
      if (top) {
        if (top && left) {
          return 'top_left';
        }
        else if (top && right) {
          return 'top_right';
        }
        else {
          return 'top';
        }
      }
      else if(bottom) {
        if (bottom && left) {
          return 'bottom_left';
        }
        else if (bottom && right) {
          return 'bottom_right';
        }
        else {
          return 'bottom';
        }
      }
      else if (left) {
        return 'left';
      }
      else if (right) {
        return 'right';
      }
      else {
        // rectangles intersect
        return null;
      }
    }
  
    
    // check is this intersects rec
    intersect(rec) {
      return (this.p1.x < rec.p2.x && this.p2.x > rec.p1.x && this.p1.y < rec.p2.y && this.p2.y > rec.p1.y);
    }
  
    // check if this touches rec
    touch(rec) {
      return (this.p1.x <= rec.p2.x && this.p2.x >= rec.p1.x && this.p1.y <= rec.p2.y && this.p2.y >= rec.p1.y);
    }
  
    // gets a slice of a rectangle starting at side 'side' and extending amount units
    getSlice(side, amount) {
      let slice;
      switch (side) {
        case 'top':
          slice = new Rec(new Point(this.p1.x, this.p1.y), new Point(this.p2.x, this.p1.y + amount));
          break;
        case 'bottom':
          slice = new Rec(new Point(this.p1.x, this.p2.y - amount), new Point(this.p2.x, this.p2.y));
          break;
        case 'left':
          slice = new Rec(new Point(this.p1.x, this.p1.y), new Point(this.p1.x + amount, this.p2.y));
          break;
        case 'right':
          slice = new Rec(new Point(this.p2.x - amount, this.p1.y), new Point(this.p2.x, this.p2.y));
          break;
        default:
          console.log('missing side ' + side)
          slice = new Rec(new Point(0,0), new Point(0,0));
          break;
      }

      slice.side = side; // debugging
      return slice;
    }

    getDivideOrientation() {
      if (this.width > this.height) {
        return 'horizontal';
      }
      else if (this.width < this.height) {
        return 'vertical';
      }
      else {
        return Math.random() < 0.5 ? 'horizontal' : 'vertical';
      }
    }

    divide(orientation, percentage) {
      let rec1;
      let rec2;
      switch(orientation) {
        case 'vertical':
          let height = Math.ceil(this.height * percentage);
          rec1 = new Rec(this.p1,new Point(this.p2.x,this.p1.y + height));
          rec1.parent = this.id;
          rec2 = new Rec(new Point(this.p1.x, this.p1.y + height), this.p2);
          rec2.parent = this.id;
          return [rec1, rec2];
          break;
        case 'horizontal':
          let width = Math.ceil(this.width * percentage);
          rec1 = new Rec(this.p1,new Point(this.p1.x + width,this.p2.y));
          rec1.parent = this.id;
          rec2 = new Rec(new Point(this.p1.x + width, this.p1.y),this.p2);
          rec2.parent = this.id;

          return [rec1, rec2];
          break;
      }
    }

    scale(amount) {
      this.width = Math.ceil(this.width * amount);
      this.height = Math.ceil(this.height * amount);
      this.p2.x = this.p1.x + this.width;
      this.p2.y = this.p1.y + this.height;
    }

    scaleX(amount) {
      this.width = Math.ceil(this.width * amount);
      this.p2.x = this.p1.x + this.width;
    }

    scaleY(amount) {
      this.height = Math.ceil(this.height * amount);
      this.p2.y = this.p1.y + this.height;
    }

    // Get the shortest distance between two rectangles
    getShortestDistance(rec, as_object = false) {
      var obj = {};
      obj.relative_position = this.getRelativePosition(rec);
  
      switch (obj.relative_position) {
        case 'top_left':
          obj.p1 = new Point(this.p1.x, this.p1.y);
          obj.p2 = new Point(rec.p2.x,  rec.p2.y);
          obj.distance = Math.abs(obj.p1.getDistance(obj.p2));
          break;
        case 'top_right':
          obj.p1 = new Point(this.p2.x, this.p1.y);
          obj.p2 = new Point(rec.p1.x, rec.p2.y);
          obj.distance = Math.abs(obj.p1.getDistance(obj.p2));
          break;
        case 'top':
          obj.p1 = this.p1;
          obj.p2 = rec.p2;
          obj.distance= Math.abs(this.p1.y - rec.p2.y);
          break;
        case 'bottom_left':
          obj.p1 = new Point( this.p1.x,  this.p2.y);
          obj.p2 = new Point(rec.p2.x, rec.p1.y);      
          obj.distance = Math.abs(obj.p1.getDistance(obj.p2));
          break;
        case 'bottom_right':
          obj.p1 = new Point(this.p2.x,  this.p2.y);
          obj.p2 = new Point(rec.p1.x, rec.p1.y);
          obj.distance = Math.abs(obj.p1.getDistance(obj.p2));
          break;
        case 'bottom':
          obj.p1 = this.p2;
          obj.p2 = rec.p1;
          obj.distance = Math.abs(this.p2.y - rec.p1.y);
          break;
        case 'right':
          obj.p1 = this.p2;
          obj.p2 = rec.p1;
          obj.distance = Math.abs(this.p2.x - rec.p1.x);
          break;
        case 'left':
          obj.p1 = this.p1;
          obj.p2 = rec.p2;
          obj.distance = Math.abs(this.p1.x - rec.p2.x);
          break;
        default:
          obj.distance = 0;
      }
  
      return as_object ? obj : obj.distance;
    }
  
    getOverlap(rec) {
      var min;
      var max;
      var p1;
      var p2;
      
      // we only check overlap on parallel edges
      var relative_position = this.getRelativePosition(rec);
  
      switch (relative_position) {
        case 'top':
        case 'bottom':
          // to the left of rec
          if (this.p1.x < rec.p1.x) {
            if (this.p2.x > rec.p1.x) {
              max = Math.max(this.p1.x, rec.p1.x);
              min = Math.min(this.p2.x, rec.p2.x);
              return new OverlapRange('x',max, min);
            }
          }
          // to the right of rec
          else if (this.p1.x < rec.p2.x) {
            max = Math.max(this.p1.x, rec.p1.x);
            min = Math.min(this.p2.x, rec.p2.x);
            return new OverlapRange('x', max, min);
          }
          // same x coords
          else {
            return new OverlapRange('x',this.p1.x, this.p2.x);
          }
          break;
        case 'right':
        case 'left':
          max = Math.max(this.p1.y, rec.p1.y);
          min = Math.min(this.p2.y, rec.p2.y);
          return new OverlapRange('y',max, min);
          break;
      }
  
    }
  
    fitRoom(map_params) {
      
      var room = new Rec(this.p1, this.p2);
      room.id = this.id;
      room.parent = this.parent;
      
      // The minimum room height and width is defined in the Map params.
      // Return null if the room's height or width is less than the min values + 2 (1 tile border on each side)
      if ( (room.height -2) < (map_params.min_room_height) || (( room.width -2) < map_params.min_room_height) ) {
        //console.log('room too small');
        return null;
      }
  
      // Set room width random number between min_room_width and container.width
      var rw = Math.random();
      //console.log ('rw = ' + rw);
      room.width = Math.ceil(map_params.min_room_width + (( this.getWidth() - 2 - map_params.min_room_width) * rw));
  
      // Set room heigth random number between min_room_height and container.height
      var rh = Math.random();
      //console.log ('rh = ' + rh);
  
      room.height = Math.ceil( map_params.min_room_height + (( this.getHeight() - 2 - map_params.min_room_height) * rh));

      // x_range is the width diff between bounding rec and room, used to computer room x pos
      var x_range = this.getWidth() - room.width;
      var rx = Math.ceil(x_range * Math.random());
  
      //console.log('x_range =' + x_range);
      //console.log('rx =' + rx);
  
      // y_range is the height diff between bounding rec and room, used to computer room y pos
      var y_range = this.getHeight() - room.height;
      var ry = Math.ceil(y_range * Math.random());
  
      //console.log('y_range=' + y_range);
      //console.log('ry =' + ry);
  
      room.p1.x = (room.p1.x + rx);
      room.p1.y = (room.p1.y + ry);
      //console.log('width used for x =' + width);    
      //console.log('height used for y =' + height);
  
      room.p2.x = room.p1.x + room.width;
      room.p2.y = room.p1.y + room.height;  
     
      //console.log(room);
      // DEBUG room #
      //ctx.font = "40px Georgia";
      //ctx.fillStyle = 'rgb(0,0,0)'; 
      //ctx.fillText(room.id, (room.center.x * this.map_params.tile_width),(room.center.y *  this.map_params.tile_height) );
  
      // Debug corners
      //ctx.fillText(room.p1.x + ',' + room.p1.y, (room.p1.x * this.map_params.tile_width),(room.p1.y *  this.map_params.tile_height) );

      // We need to recalc the center after points have been modified
      room.setCenter();
      return room;
    }
  
    getRandomPoint() {
      let x_offset = Math.floor(this.getWidth() * Math.random());
      let y_offset = Math.floor(this.getHeight() * Math.random());
      return new Point(this.p1.x + x_offset,this.p1.y + y_offset);
    }

    randomColor() {
      const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'); 
      return randomColor;

    }
    render(ctx, tile_width, tile_height) {
      if (arguments.length == 3) {
        this.color = this.randomColor();
      }
      else {
        this.color =  colorNameToRgb(arguments[3]);
      }
      ctx.fillStyle = 'rgb(' + this.color[0] + ',' + this.color[1] + ',' + this.color[2] + ',' + this.color[3] + ')';
      ctx.fillRect(this.p1.x * tile_width, this.p1.y * tile_height, this.getWidth() * tile_width, this.getHeight() * tile_height);
    }

    getData() {
      return {
        id: this.id,
        p1: this.p1.getData(),
        p2: this.p2.getData(),
        width: this.width,
        height: this.height,
        center: this.center.getData(),
      }
    }
  
  };

//  module.exports = Rec
  