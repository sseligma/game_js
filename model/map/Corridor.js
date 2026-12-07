import Point from './Point.js';
import Rec from './Rec.js';

export default class Corridor {
    constructor(edge, rooms) {
      this.edge = edge;
      this.rooms = rooms;
      this.type; // corridor types are 's' for straight, 'l' for l-shaped (2 section), or 'z' for z-shaped (3 section)
      this.sections = [];
      this.tmp_recs = [];
      var overlapRange;
      var midPoint;
      var start; // min x or y coord
      var end; // max x or uy coord
      var section;
      this.relative_position = this.edge.edge_obj.relative_position;
      var intersect;
      var tmp_recs = [];
      var tmp_sections = [];
      var fit = [true,true,true,true];
      var corridor_width;
      //console.log(this.relative_position);
      this.source = this.rooms[this.edge.source];
      this.destination = this.rooms[this.edge.destination];
      overlapRange = this.source.getOverlap(this.destination);
      console.log(this.relative_position);
      switch(this.relative_position) {
        case 'bottom':
        case 'top':
          this.type = 's';
          if (overlapRange != undefined) {
            midPoint = Math.floor((overlapRange.min + overlapRange.max) / 2);
            // this.destination is above
            if (this.source.p1.y > this.destination.p2.y) {
              start = this.destination.p2.y;
              end = this.source.p1.y;
            }
            else {
              start = this.source.p2.y;
              end = this.destination.p1.y;
            }
            corridor_width = overlapRange.amount > 2 ? Math.ceil(Math.random() * 2) : 1;
            section = new Rec(new Point(midPoint, start), new Point((midPoint + corridor_width), end));
            this.sections.push(section);    
          }      
          break;
        case 'right':
        case 'left':
          this.type = 's';
          if (overlapRange != undefined) {
            midPoint = Math.floor((overlapRange.min + overlapRange.max) / 2);
            if (this.source.p2.x < this.destination.p1.x) {
              start = this.source.p2.x;
              end = this.destination.p1.x;
            }
            else {
              start = this.destination.p2.x;
              end = this.source.p1.x;
            }
            corridor_width = overlapRange.amount > 2 ? Math.ceil(Math.random() * 2) : 1;
            section = new Rec(new Point(start, midPoint), new Point(end, (midPoint + corridor_width)));
            this.sections.push(section);          
          }          
          break;
        case 'top_right':
          this.tmp_recs.push(new Rec(new Point(this.source.center.x, this.destination.center.y), new Point(this.destination.p1.x, this.source.p1.y)));
          this.tmp_recs.push(new Rec(new Point(this.source.p2.x, this.destination.p2.y), new Point(this.destination.center.x, this.source.center.y)));
          this.tmp_recs.push(new Rec(new Point(this.source.p2.x - 1 , this.destination.p2.y -1), new Point(this.destination.p1.x, this.source.p1.y)));
          this.tmp_recs.push(new Rec(new Point(this.source.p2.x, this.destination.p2.y), new Point(this.destination.p1.x + 1, this.destination.p1.y + 1)));
            
          for (var r = 0; r < this.rooms.length; r++) {
            if (r != this.edge.source && r != this.edge.destination) {
              if (this.rooms[r].touch(this.tmp_recs[0])) {
                fit[0] = false;
              }
              if (this.rooms[r].touch(this.tmp_recs[1])) {
                fit[1] = false;
              }
              if (this.rooms[r].touch(this.tmp_recs[2])) {
                fit[2] = false;
              }
              if (this.rooms[r].touch(this.tmp_recs[3])) {
                fit[3] = false;
              }
            }
          }
            
          if (fit[0]) {
            console.log('fit 0 for edge ' + this.edge.source + ' ' + this.edge.destination);
            section = this.tmp_recs[0].getSlice('top',1);
            section.fit = 0;
            this.sections.push(section);          
            section =  this.tmp_recs[0].getSlice('left',1);
            section.fit = 0;
            this.sections.push(section);          
          }
          else if (fit[1]) {
            console.log('fit 1 for edge ' + this.edge.source + ' ' + this.edge.destination);
            section = this.tmp_recs[1].getSlice('right',1);
            section.fit = 1;
            this.sections.push(section);          
            section =  this.tmp_recs[1].getSlice('bottom',1);
            section.fit = 1;
            this.sections.push(section);          
          }
          else if (fit[2]) {
            console.log('fit 2 for edge ' + this.edge.source + ' ' + this.edge.destination);
            section = this.tmp_recs[2].getSlice('top',1);
            section.fit = 2;
            this.sections.push(section);          
            section =  this.tmp_recs[2].getSlice('left',1);
            section.fit = 2;
            this.sections.push(section);          
          }
          else if (fit[3]) {
            console.log('fit 3 for edge ' + this.edge.source + ' ' + this.edge.destination);
            section = this.tmp_recs[3].getSlice('right',1);
            section.fit = 3;
            this.sections.push(section);          
            section =  this.tmp_recs[3].getSlice('bottom',1);
            section.fit = 3;
            this.sections.push(section);          
          }
          break;
        case 'bottom_right':
          this.tmp_recs.push(new Rec(new Point(this.source.center.x, this.source.p2.y), new Point(this.destination.p1.x, this.destination.center.y)));
          this.tmp_recs.push(new Rec(new Point(this.source.p2.x, this.source.center.y), new Point(this.destination.center.x, this.destination.p1.y)));
          this.tmp_recs.push(new Rec(new Point(this.source.p2.x - 1 , this.source.p2.y), new Point(this.destination.p1.x, this.destination.p1.y + 1)));
          this.tmp_recs.push(new Rec(new Point(this.source.p2.x, this.source.p2.y - 1), new Point(this.destination.p1.x + 1, this.destination.p1.y)));
              
          for (var r = 0; r < this.rooms.length; r++) {
            if (r != this.edge.source && r != this.edge.destination) {
              if (this.rooms[r].touch(this.tmp_recs[0])) {
                fit[0] = false;
              }
              if (this.rooms[r].touch(this.tmp_recs[1])) {
                fit[1] = false;
              }
              if (this.rooms[r].touch(this.tmp_recs[2])) {
                fit[2] = false;
              }
              if (this.rooms[r].touch(this.tmp_recs[3])) {
                fit[3] = false;
              }
            }
          }
           
          if (fit[0]) {
            console.log('fit 0 for edge ' + this.edge.source + ' ' + this.edge.destination);
            section = this.tmp_recs[0].getSlice('left',1);
            this.sections.push(section);          
            section =  this.tmp_recs[0].getSlice('bottom',1);
            this.sections.push(section);          
          }
          else if (fit[1]) {
            console.log('fit 1 for edge ' + this.edge.source + ' ' + this.edge.destination);
            section = this.tmp_recs[1].getSlice('top',1);
            this.sections.push(section);          
            section =  this.tmp_recs[1].getSlice('right',1);
            this.sections.push(section);          
          }
          else if (fit[2]) {
            console.log('fit 2 for edge ' + this.edge.source + ' ' + this.edge.destination);        
            section = this.tmp_recs[2].getSlice('left',1);
            this.sections.push(section);          
            section =  this.tmp_recs[2].getSlice('bottom',1);
            this.sections.push(section);          
          }
          else if (fit[3]) {
            console.log('fit 3 for edge ' + this.edge.source + ' ' + this.edge.destination);
            section = this.tmp_recs[3].getSlice('top',1);
            this.sections.push(section);          
            section =  this.tmp_recs[3].getSlice('right',1);
            this.sections.push(section);          
          }
          break;
        case 'top_left':
          this.tmp_recs.push(new Rec(new Point(this.destination.p2.x, this.destination.center.y), new Point(this.source.center.x, this.source.p1.y)));
          this.tmp_recs.push(new Rec(new Point(this.destination.center.x, this.destination.p2.y), new Point(this.source.p1.x, this.source.center.y)));
          this.tmp_recs.push(new Rec(new Point(this.destination.p2.x - 1 , this.destination.p2.y), new Point(this.source.p1.x, this.source.p1.y + 1)));
          this.tmp_recs.push(new Rec(new Point(this.destination.p2.x, this.destination.p2.y - 1), new Point(this.source.p1.x + 1, this.source.p1.y)));
            
          console.log(this.tmp_recs);
          for (var r = 0; r < this.rooms.length; r++) {
            if (r != this.edge.source && r != this.edge.destination) {
              if (this.rooms[r].touch(this.tmp_recs[0])) {
                fit[0] = false;
              }
              if (this.rooms[r].touch(this.tmp_recs[1])) {
                fit[1] = false;
              }
              if (this.rooms[r].touch(this.tmp_recs[2])) {
                fit[2] = false;
              }
              if (this.rooms[r].touch(this.tmp_recs[3])) {
                fit[3] = false;
              }
            }
          }
            
          if (fit[0]) {
            console.log('fit 0 for edge ' + this.edge.source + ' ' + this.edge.destination);
            section = this.tmp_recs[0].getSlice('top',1);
            this.sections.push(section);          
            section =  this.tmp_recs[0].getSlice('right',1);
            this.sections.push(section);          
          }
          else if (fit[1]) {                 
            console.log('fit 1 for edge ' + this.edge.source + ' ' + this.edge.destination);
            section = this.tmp_recs[1].getSlice('bottom',1);
            this.sections.push(section);          
            section =  this.tmp_recs[1].getSlice('left',1);
            this.sections.push(section);          
          }
          else if (fit[2]) {
            console.log('fit 2 for edge ' + this.edge.source + ' ' + this.edge.destination);
            section = this.tmp_recs[2].getSlice('bottom',1);
            this.sections.push(section);          
            section =  this.tmp_recs[2].getSlice('left',1);
            this.sections.push(section);          
          }
          else if (fit[3]) {
            console.log('fit 3 for edge ' + this.edge.source + ' ' + this.edge.destination);
            section = this.tmp_recs[3].getSlice('top',1);
            this.sections.push(section);          
            section =  this.tmp_recs[3].getSlice('right',1);
            this.sections.push(section);          
          }
          break;
        case 'bottom_left':
          this.tmp_recs.push(new Rec(new Point(this.destination.center.x, this.source.center.y), new Point(this.source.p1.x,this.destination.p1.y)));
          this.tmp_recs.push(new Rec(new Point(this.destination.p2.x, this.source.p2.y), new Point(this.source.center.x, this.destination.center.y)));
          this.tmp_recs.push(new Rec(new Point(this.destination.p2.x - 1 , this.source.p2.y - 1), new Point(this.source.p1.x, this.destination.p1.y)));
          this.tmp_recs.push(new Rec(new Point(this.destination.p2.x, this.source.p2.y), new Point(this.source.p1.x + 1, this.destination.p1.y + 1)));
                      
          for (var r = 0; r < this.rooms.length; r++) {
            if (r != this.edge.source && r != this.edge.destination) {
              if (this.rooms[r].touch(this.tmp_recs[0])) {
                fit[0] = false;
              }
              if (this.rooms[r].touch(this.tmp_recs[1])) {
                fit[1] = false;
              }
              if (this.rooms[r].touch(this.tmp_recs[2])) {
                fit[2] = false;
              }
              if (this.rooms[r].touch(this.tmp_recs[3])) {
                fit[3] = false;
              }
            }
          }
            
          if (fit[0]) {
            console.log('fit 0 for edge ' + this.edge.source + ' ' + this.edge.destination);
            section = this.tmp_recs[0].getSlice('top',1);
            section.fit = 0;               
            this.sections.push(section);          
            section =  this.tmp_recs[0].getSlice('left',1);
            section.fit = 0;               
            this.sections.push(section);          
          }
          else if (fit[1]) {
            console.log('fit 1 for edge ' + this.edge.source + ' ' + this.edge.destination);
            section = this.tmp_recs[1].getSlice('right',1);
            section.fit = 1;               
            this.sections.push(section);          
            section =  this.tmp_recs[1].getSlice('bottom',1);
            section.fit = 1;               
            this.sections.push(section);          
          }
          else if (fit[2]) {
            console.log('fit 2 for edge ' + this.edge.source + ' ' + this.edge.destination);
            section = this.tmp_recs[2].getSlice('top',1);
            section.fit = 2;               
            this.sections.push(section);          
            section =  this.tmp_recs[2].getSlice('left',1);
            section.fit = 2;               
            this.sections.push(section);          
          }
          else if (fit[3]) {
            console.log('fit 3 for edge ' + this.edge.source + ' ' + this.edge.destination);
            section = this.tmp_recs[3].getSlice('right',1);
            section.fit = 3;               
            this.sections.push(section);          
            section =  this.tmp_recs[3].getSlice('bottom',1);
            section.fit = 3;               
            this.sections.push(section);          
          }
          break;
        default:
          break;
      }
    }

    getData() {
      return {
        'sections': this.sections,
      }
    }
    
  }
  