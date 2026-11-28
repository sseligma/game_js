import Entity from './../entity/Entity.js';
import Location from './../location/Location.js';

// Game Object Types
/*
item
  wearable_item
    armor
    helm
    cloak
    robe
    ring
    necklace
    amulet
    talisman
    scarab
    bracers
    bracelet
    armband
    gloves
    gauntlets   
  weildable_item
    melee weapon
      two-handed
    ranged weapon
      thrown weapon
        spear
        javelin
        dart
      projectile weapon
        bow
        crossbow
        sling
        blowgun
    shield
    rod
    wand
    staff
  ammunition
    sling_bullet
    arrow
    bolt
  structure
  portal 
  money
    gold
    silver
    platinum
    mithril
    gem
    jewelry
  container
  consumable item
   potion
   food
actor
*/

export default class GameObject extends Entity {

  static objectType = {
    actor: {
      type: 'actor',
      base_table: 'actor'
    },
    item: {
      type: 'item',
    },
    money: {
      type: 'money',
      base_table: 'game_object'
    },
    gold: {
      type: 'gold',
      base_table: 'game_object',
      group_together: true,
      money: true,
    },
    silver: {
      type: 'silver',
      group_together: true,
      money: true,
    },
    platinum: {
      type: 'platinum',
      group_together: true,
      money: true,
    },
    mithril: {
      type: 'mithril',
      group_together: true,
      money: true,
    },
    gem: {
      type: 'gem',
      money: true,
    },
    jewelry: {
      type: 'jewelry',
      money: true,
    },
    longsword: {
      type: 'longsword',
      base_table: 'game_object',
      weildable_item: true,
      melee_weapon: true,
      two_handed: true,
      edged_weapon: true,
    },
  }

  constructor(params) {
  	super(params);
    this.object_type_attributes = GameObject.objectType[this.type];
  }

  getFields() {
    return [
    'id',
	  'type',
	  'name',
	  'location',
    'parent_type',
    'parent_id',
    'attributes',
    'placement_type',
    'quantity',
    'tile'
    ];
  }
	  
  static get(params) {
      let game_object = new GameObject({
        id: result[0].id,
        type: result[0].type,
        name: result[0].name,
        parent_type: result[0].parent_type,
        parent_id: result[0].parent_id,
        placement_type: result[0].placement_type,
        quantity: result[0].quantity,
        tile: result[0].tile, 
        location: {
          game_id: result[0].game_id,
          world_id: result[0].world_id,
          map_id: result[0].map_id,
          x: result[0].x,
          y: result[0].y,
        }
      });
  
  }
    
  save() {
	let data = {	
	  type: this.type,
	  name: this.name,
	};

	if (this.location) {
	  data.game_id = this.location.game_id;
	  data.world_id = this.location.world_id,
	  data.map_id = this.location.map_id,
	  data.x = this.location.x;
	  data.y = this.location.y;
	}

  	this.connection.query('INSERT INTO game_object SET ?', data, (err, result) => {
      if(err) {
        return this.defer.reject(err);
      }
	  this.set('id', result.insertId);
      return this.defer.resolve(this.id);
    });
  	
  	return this.defer.promise;
  }

  static list(params) {
	  var defer = q.defer();
	  var sql = 'SELECT * FROM game_object';
  	connection.query(sql, function (err, result) {
	    if (err){
	      return defer.reject(err);
	    }
	    return defer.resolve(result);	      	
	  });
  	
  	return defer.promise;		
  }

  getData() {
    let data = {};
    let fields = this.getFields();
    for (var i = 0; i < fields.length; i++) {
      data[fields[i]] = this[fields[i]];
    }

    return data;
  }

  setLocation(location) {
    let params = [
      location.game_id,
      location.world_id,
      location.map_id,
      location.x,
      location.y,
      this.id,
    ];
	  this.defer = q.defer();
    this.connection.query(`update ${this.base_table} SET game_id = ?, world_id = ?, map_id = ?, x = ?, y = ? where id = ?`, params, (err, result) => {
      if(err) {
        return this.defer.reject(err);
      }
	    this.set('location', location);
      return this.defer.resolve(this);
    });
  	
  	return this.defer.promise;

  }

  setParent(parent_type, parent_id, placement_type) {
    console.log('set parent - location');
    console.log(this.location);
    let params = [
      parent_type,
      parent_id,
      placement_type,
      this.id,
    ];
	  this.defer = q.defer();
    this.connection.query(`update ${this.base_table} SET map_id = null, x = null, y = null, parent_type = ?, parent_id = ?, placement_type = ? where id = ?`, params, (err, result) => {
      if(err) {
        return this.defer.reject(err);
      }
	    this.location.map_id = null;
      this.location.x = null;
      this.location.y = null;
      this.parent_type = parent_type;
      this.parent_id = parent_id,
      this.placement_type = placement_type;
      return this.defer.resolve(this);
    });
  	
  	return this.defer.promise;

  }

  /**
   * get objects for actor
   *
   * @param actor_id
   */
  static getObjectsForActor(actor_id) {
    var defer = q.defer();
    var sql = "SELECT * FROM game_object where parent_type = 'actor' and parent_id = ? ";
    connection.query(sql, [actor_id], function (err, result) {
      if (err){
        return defer.reject(err);
      }
      return defer.resolve(result);	      	
    });  	
    
    return defer.promise;		
  }
  

  /**
   *Determine if actor or game_object is at a location
  */
  static getObjectAtLocation(type, id,location) {
    var defer = q.defer();
    let sql = `select * from ${type} where id = ? and game_id = ? and world_id = ? and map_id = ? and x = ? and y = ?`;
    let params = [
      id,
      location.game_id,
      location.world_id,
      location.map_id,
      location.x,
      location.y
    ];

    connection.query(sql, params, (err, result) => {
      if(err) {
        return defer.reject(err);
      }
      if (result.length == 0) {
        return defer.resolve(null);
      }

      let row = result[0];
      console.log('FOUND OBJECT');
      console.log(row.type);
      if (GameObject.objectType[row.type].base_table == 'game_object') {
        console.log('GETTING GANE OBHEC');
        GameObject.get({id: row.id}).then(game_object => {
          console.log('returning game object');
          console.log(game_object);
          return defer.resolve(game_object);
        }).catch(err => {
          console.log(err); 
          return defer.reject(err);
        });	  
      }
      else {
        console.log('not a game object');
        return defer.resolve(null);
      }
    });
  	
  	return defer.promise;

  }

  delete() {
    this.defer = q.defer();
    let sql = 'delete from game_object where id = ?';
    
    let params = [
      this.id,
    ];

    connection.query(sql, params, (err, result) => {
      if(err) {
        return this.defer.reject(err);
      }
      connection.query('delete from item_attribute where entity_id = ?', params, (err, result) => {
        if(err) {
          return this.defer.reject(err);
        }
        return this.defer.resolve(this);
  
      });

    });
  	
  	return this.defer.promise;

  }


  // Changed the quantity of a game object record
  changeQuantity(quantity) {
    this.defer = q.defer();
    let sql = 'update game_object SET quantity = ? where id = ?';
    
    let params = [
      quantity,
      this.id,
    ];

    connection.query(sql, params, (err, result) => {
      if(err) {
        return this.defer.reject(err);
      }
      this.quantity = quantity;
      return this.defer.resolve(this);
    });
  	
  	return this.defer.promise;

  }

  
}
