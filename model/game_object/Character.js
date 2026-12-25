import Actor from './Actor.js';

export default class Character extends Actor {

  constructor(params) {
  	super(params);  
    if (params && params.inventory != undefined) {
      this.inventory = params.inventory;
    }
    else {
      this.inventory = {
        pack: [],
      }
    }

    if (params && params.counts != undefined) {
      this.counts = params.counts;
    }
    else {
      this.counts = {
        gold: 0,
      }
    }

  }

  static placementType = {
    HEAD: 'head',
	  BODY: 'body',
	  LEFT_HAND: 'left_hand',
	  RIGHT_HAND: 'right_hand',
	  LEFT_RING_FINGER: 'left_ring_finger',
	  RIGHT_RING_FINGER: 'right_ring_finger',
	  NECK: 'neck',
	  FEET: 'feet',
	  PACK: 'pack',
    BACK_PACK_TOP_LEFT: 'back_pack_middle_middle',
    BACK_PACK_TOP_MIDDLE: 'back_pack_middle_middle',
    BACK_PACK_TOP_RIGHT: 'back_pack_middle_middle',
    BACK_PACK_MIDDLE_LEFT: 'back_pack_middle_middle',
    BACK_PACK_MIDDLE_MIDDLE: 'back_pack_middle_middle',
    BACK_PACK_MIDDLE_RIGHT: 'back_pack_middle_middle',
    BACK_PACK_BOTTOM_LEFT: 'back_pack_middle_middle',
    BACK_PACK_BOTTOM_MIDDLE: 'back_pack_middle_middle',
    BACK_PACK_BOTTOM_RIGHT: 'back_pack_middle_middle',
    BELT_LEFT_FRONT: 'belt_left_front',
	  BELT_CENTER_FRONT: 'belt_center_front',
	  BELT_RIGHT_FRONT: 'belt_right_front',
	  BELT_LEFT_SIDE: 'belt_left_side',
	  BELT_RIGHT_SIDE: 'belt_right_side',
	  BELT_LEFT_REAR: 'belt_left_rear',
	  BELT_CENTER_REAR: 'belt_center_rear',
	  BELT_RIGHT_REAR: 'belt_right_rear',
	  MONEY: 'money',
  }

  getFields() {
    return super.getFields().concat(['uid','inventory','counts']);
  }

}