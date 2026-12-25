export default class Entity {
	
	constructor(params) {  	
  	this.params = params == undefined?{}:params;
  	this.setFields();
	}
  
  getFields() {
    return [];	
  }

  setFields() {
    //console.log('setFields');
    var fields = this.getFields();  
    //console.log(fields);
    for (var i = 0; i < fields.length; i++) {
    	if (this.params[fields[i]] != undefined) {
    		this[fields[i]] = this.params[fields[i]];
    	}
    }
    if (this.id == undefined) {
      this.id = crypto.randomUUID();
    }
  }

  getId() {
    return this.id;
  }

  set(field,value) {
    this[field] = value;	
  }
  
	save() {
	}
	
	getData() {
	  var data = {};
    var fields = this.getFields();  
    for (var i = 0; i < fields.length; i++) {
      data[fields[i]] = this[fields[i]];
    }
	  
    return data;
    
	}
	
	static list(params) {
		
	}
	
}