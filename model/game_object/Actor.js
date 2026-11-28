import GameObject from './GameObject.js';

export default class Actor extends GameObject {

  constructor(params) {
  	super(params);  
  }

  getFields() {
    return super.getFields().concat(['uid','inventory','counts']);
  }

}