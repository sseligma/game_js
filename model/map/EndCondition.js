export default class EndCondition {
    constructor(type,value) {
      this.type = type; // type = 'min_width', 'min_length', 'min_area', 'num_room',
      this.value = value; // value = arrea, width, or length
    }
  }

//module.exports = EndCondition  