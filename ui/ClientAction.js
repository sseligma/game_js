
import Input from './Input.js';
import Map from './../model/map/Map.js';

export default class ClientAction {

  static  actions = {
    JOIN_GAME: 'join_game',
    MOVE_PLAYER: 'move_player',
    MOVE_NORTH : 'move_north',
    MOVE_NORTH_EAST: 'move_north_east',
    MOVE_EAST: 'move_east',
    MOVE_SOUTH_EAST: 'move_south_east',
    MOVE_SOUTH: 'move_south',
    MOVE_SOUTH_WEST: 'move_south_west',
    MOVE_WEST: 'move_west',
    MOVE_NORTH_WEST: 'move_north_west',
    EXIT_GAME: 'exit_game',
    PICKUP_OBJECT: 'pickup_object',
    DROP_OBJECT: 'drop_object',
  }       
  
  static direction = {
    NORTH : 'north',
    NORTH_EAST: 'north_east',
    EAST: 'east',
    SOUTH_EAST: 'south_east',
    SOUTH: 'south',
    SOUTH_WEST: 'south_west',
    WEST: 'west',
    NORTH_WEST: 'north_west',
  }

  static showMessage(content) {
    document.getElementById('console').innerHTML = content;
  }

  static floor_tiles = [
    2,
    4
  ];

  static movePlayer = function(direction) {
    let player = game.actors[game.player_id];
    let locations = game.worlds[game.world_id].maps[game.map_id].locations;
    let max_x = game.worlds[game.world_id].maps[game.map_id].max_x;
    let max_y = game.worlds[game.world_id].maps[game.map_id].max_y;
    let location  = {x: player.location.x, y: player.location.y};
    //let x = player.location.x;
    //let y = player
    console.log('move player ' + direction);
    switch(direction) {
      case ClientAction.direction.NORTH:
        location.y--;
        break;
      case ClientAction.direction.NORTH_EAST:
        location.y--;
        location.x++;
        break;
      case ClientAction.direction.EAST:
        location.x++;
        break;
      case ClientAction.direction.SOUTH_EAST:
        location.y++;
        location.x++;
        break;
      case ClientAction.direction.SOUTH:
        location.y++;
        break;
      case ClientAction.direction.SOUTH_WEST:
        location.y++;
        location.x--;
        break;
      case ClientAction.direction.WEST:
        location.x--;
        break;
      case ClientAction.direction.NORTH_WEST:
        location.y--;
        location.x--;
        break;    
    }

    // we need to make sure location is open tile migh tbe diff than location type but for now use tile 2
    if (location.y < max_y && location.x < max_x) {    
      if (ClientAction.floor_tiles.indexOf(locations[location.y][location.x].location_type) != -1) {
        player.location.y = location.y;
        player.location.x = location.x;
        viewport.render(); 
      }
      else {
        console.log('blocked');
      }
    }
    else {
      console.log('out of bounds');
    }

  }

  /*    var defer = q.defer();
    Character.get({id: this.session.character.id}).then(character => {
      let location = character.location;
      this.response.original_location = {x: location.x, y: location.y};
      console.log(this.direction) ;    
      switch(this.direction) {
        case Action.direction.NORTH:
          location.y--;
          break;
        case Action.direction.NORTH_EAST:
          location.y--;
          location.x++;
          break;
        case Action.direction.EAST:
          location.x++;
          break;
        case Action.direction.SOUTH_EAST:
          location.y++;
          location.x++;
          break;
        case Action.direction.SOUTH:
          location.y++;
          break;
        case Action.direction.SOUTH_WEST:
          location.y++;
          location.x--;
          break;
        case Action.direction.WEST:
          location.x--;
          break;
        case Action.direction.NORTH_WEST:
          location.y--;
          location.x--;
          break;    
      } 
  
      this.canMove(location).then(result => {
        if (result) {
          character.setLocation(location).then(result => {
            this.response.location = location.getData();
            return defer.resolve(this.response);
          });
        }
        else {
          this.response.errors.push('blocked');
          return defer.resolve(this.response);
        }  
      }).catch(err => {
        console.log(err);
        return defer.reject(err);
      });
        
    }).catch(err => {
      console.log(err);
      return defer.reject(err);
    });
*/
  static exitGame = function() {
    // Link to open the dialog
	  $( "#dialog" ).dialog({
      autoOpen: true,
      resizable: false,
      buttons: {
        "Yes": function () {
          socket.emit('action', {
            action_type: 'exit_game',
          });
          console.log('exit');
        },
        "No": function () {
          $(this).dialog("close");
        }
      },
      open: function () {
        let markup = '<div>Are you sure you want to exit the game?</div>';
        $(this).html(markup);
      },
      title: 'Exit game',
      modal: true
    });
  }

  static pickupObject = function(id) {

    console.log('id = ' + id);
    let location = game.actors[game.player_id].location;
    let object_data = Map.getObjectsAtLocation(location);
    let keys = Object.keys(object_data);

    console.log(keys);
    // return if there is nothing to pickup
    if (!keys) {
      return;
    }
    
    let object_id = null;

    // if there is only one object at the location, select it
    if (keys.length == 1) {
      object_id = keys[0];
    }
    // if an int id is passed, get the object id at that index 
    else if (parseInt(id) != NaN) {
      object_id = keys[parseInt(id)];
      console.log(object_id);
    }

    if (object_id == undefined) {
      window.input_context = Input.input_context.PICKUP_OBJECT;
      
      const el = template.html('modal',{title: 'Pickup Item', body: template.objectList()});
      document.getElementById('modal-wrapper').replaceChildren(el);
      let modalElement = document.getElementById('ui-modal');
      let modalInstance = bootstrap.Modal.getOrCreateInstance(modalElement);
      modalElement.addEventListener('hidden.bs.modal', function (event) {
        window.input_context = Input.input_context.PICKUP_OBJECT;
      });
      modalElement.addEventListener('hidden.bs.modal', function (event) {
        input_context = 'move_player';
      });

      const pickupLink = document.querySelector('.pickup-object');
      pickupLink.addEventListener('click', (event) => {
        let object_id = event.target.getAttribute('data-object-id');
        ClientAction.pickupObject(object_id); 
      });

      modalInstance.show();
    }
    else {
      let obj = object_data[object_id];
      let object_type = obj.type;
      if (obj.object_type_attributes.money) {
        // increase the money counts
        game.player.counts[object_type] += obj.quantity;
        // remove the money opject from the object data
        delete object_data[object_id];
      }
      else {
        game.player.inventory.pack[object_id] = obj;
        delete object_data[object_id];
      }
      window.input_context = Input.input_context.MOVE_PLAYER;
      //let modalElement = document.getElementById('ui-modal');
      //let modalInstance = bootstrap.Modal.getOrCreateInstance(modalElement);
      //modalInstance.close();
    }
  }

  static dropObject = function(id) {
    window.input_context = Input.input_context.DROP_OBJECT; 
    if (id == undefined) {
      const el = template.html('modal',{title: 'Drop Item', body: template.inventoryList()});
      document.getElementById('modal-wrapper').replaceChildren(el);
      const modalElement = document.getElementById('ui-modal');
      const modalInstance = bootstrap.Modal.getOrCreateInstance(modalElement);
      modalElement.addEventListener('hidden.bs.modal', function (event) {
        input_context = 'drop_object';
      });
      modalElement.addEventListener('hidden.bs.modal', function (event) {
        input_context = 'move_player';
      });

      const dropLink = document.querySelector('.drop-object');
      dropLink.addEventListener('click', (event) => {
        let object_id = event.target.getAttribute('data-object-id');
        ClientAction.dropObject(object_id); 
      });

      modalInstance.show();
    }
    else {
      // if an integer is passed from a keyboard drop command, get the object id using id as the index
      if (parseInt(id) != NaN) {
        const keys = Object.keys(game.player.inventory.pack);
        id = keys[parseInt(id)];
      }

      if (game.player.inventory.pack[id] != undefined) {
        const modalElement = document.getElementById('ui-modal');
        const modalInstance = bootstrap.Modal.getOrCreateInstance(modalElement);
        let location = game.actors[game.player_id].location;
        let object_data = Map.getObjectsAtLocation(location);
        object_data[id] = game.player.inventory.pack[id];
        delete game.player.inventory.pack[id];
        modalInstance.hide();
        console.log('you dropped ' + id);

      }
      else {
        console.log('you do not have that object');
      }
    }

  }

  static handleMessage = function(msg) {
    console.log(msg);

    switch(msg.action_type) {
      case 'join_game':
        // Only update actors and display if new actor is in same game and on same map
        if(msg.actor.location.game_id == GameData.game_id && msg.actor.location.map_id == GameData.map_id) {
          let actor_key = msg.actor.id.toString();
          GameData.actor_data[actor_key] = {
            id: msg.actor.id,
            name: msg.actor.name,
            type: 'actor',
            uid: msg.actor.uid,
            game_id: msg.actor.location.game_id,
            world_id: msg.actor.location.world_id,
            map_id: msg.actor.location.map_id,
            x: msg.actor.location.x,
            y: msg.actor.location.y,
          }
          viewport.render(GameData.character.id);
        }
        break;  
  
      case 'move_player':
        if (msg.errors.length) {
          console.log(msg.errors);
        }
        else {
          let actor_id = msg.actor_id;
          GameData.actor_data[actor_id].x = msg.location.x;
          GameData.actor_data[actor_id].y = msg.location.y;
          GameData.location_data.updateLocation(msg);
          viewport.render(GameData.character.id);
          console.log(actor_id);
          console.log(GameData.character.id);
          if (actor_id == GameData.character.id) {
            GameData.location_data.describe(msg.location.x, msg.location.y);
          }
        }
        break;

      case 'pickup_object':
        // NEED TO CHECK ACTOR_ID + CHARACTER_ID
        if (msg.errors.length) {
          console.log(msg.errors);
        }
        else {
          let actor_id = msg.actor_id;
          let source_object_id = msg.source_object ? msg.source_object.id.toString() : null;
          let target_object_id =  msg.target_object ? msg.target_object.id.toString() : null;
          let x = GameData.actor_data[actor_id].x.toString();
          let y = GameData.actor_data[actor_id].y.toString();
          let quantity = null;
       
          // delete the source object from object data and location
          if (source_object_id) {
            delete GameData.object_data[source_object_id];
            delete GameData.location_data.location[x][y].object_data[source_object_id];  
          }
          viewport.render(GameData.character.id);

          // Only update inventory if actor_id = character id
          if (actor_id == GameData.character.id) {
            // if target_object is money, update attribute
            switch (msg.source_object.type) {
              case 'gold':
                quantity = parseInt($('.attribute-gold .attribute-value').html().trim());
                quantity += parseInt(msg.source_object.quantity);
                $('.attribute-gold .attribute-value').html(quantity);
                break;
              // update inventory
              default:
                console.log('pickup source object'); 
                console.log(source_object_id);
                GameData.character.inventory[target_object_id] = msg.target_object;
                break;
            }
            
            ClientAction.showMessage('You picked up ' + msg.target_object.quantity + ' ' + msg.target_object.name);
          }
        }
        break;
  
      case 'drop_object':
  
        if (msg.errors.length) {
          console.log(msg.errors);
        }
        else {
          let actor_id = msg.actor_id;
          let source_object_id = msg.source_object ? msg.source_object.id.toString() : null;
          let target_object_id =  msg.target_object ? msg.target_object.id.toString() : null;
          let x = GameData.actor_data[actor_id].x.toString();
          let y = GameData.actor_data[actor_id].y.toString();
          let quantity = null;


          // the target object has a nested structure for location, but the map is initially rendered with a flat structure.
          // ultimately we should use the same structure for both, but for now we flatten the location fields
          Object.keys(msg.target_object.location).forEach(key => {
            msg.target_object[key] = msg.target_object.location[key];
          });
          delete msg.target_object.location;
          GameData.object_data[target_object_id] = msg.target_object;
          if (GameData.location_data.location[x][y].object_data == undefined) {
            GameData.location_data.location[x][y].object_data = {};
          }
          GameData.location_data.location[x][y].object_data[target_object_id] = target_object_id;

          // Only update inventory if actor_id = character id
          if (actor_id == GameData.character.id) {
            $("#dialog").dialog("close");
          
            // delete the source object from character inventory
            if (source_object_id) {
              delete GameData.character.inventory[source_object_id];
            }

            // if target_object is money, update attribute
            switch (msg.source_object.type) {
              case 'gold':
                quantity = parseInt($('.attribute-gold .attribute-value').html().trim());
                quantity -= parseInt(msg.source_object.quantity);
                $('.attribute-gold .attribute-value').html(quantity);
                break;
              // update location data
              default:
                console.log('drop source object'); 
            }

            ClientAction .showMessage('You dropped ' + msg.target_object.quantity + ' ' + msg.target_object.name);

          }

          viewport.render(GameData.character.id);
        }
        break;
  
      case 'exit_game':
        if (msg.errors.length) {
          console.log(msg.errors);
        }
        else {
          let actor_id = msg.actor_id;
          if (msg.actor_id == GameData.character.id) {
            location.href = '/';
          }
          else if (GameData.actor_data[actor_id] != undefined) {
            console.log(actor_id + ' has left the game');
            delete GameData.actor_data[actor_id];
            viewport.render(GameData.character.id);
          }
        }
        break;
    }

  }  
}