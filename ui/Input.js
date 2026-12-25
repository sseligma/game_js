import ClientAction from './ClientAction.js';

export default class Input{

  static input_context = {
    MOVE_PLAYER : 'move_player',
    INVENTORY : 'inventory',
    PICKUP_OBJECT: 'pickup_object',
    DROP_OBJECT: 'drop_object',
  }

  constructor(win) {
    this.win = win;
    this.doc = win.document;
    //super(); // 

    this.win.addEventListener('keydown', this.getInput.bind(this));
    this.win.addEventListener('userInput', (e) => {
      this.handleUserInput(e);
    });

    this.actions = {
      JOIN_GAME : 'join_game',
      MOVE_PLAYER : 'move_player',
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
    };    

    this.inputs = {
      '38': {
        'move_player' : {
          'action' : this.actions.MOVE_PLAYER,
          'extra' : 'north', 
        }
      },
      '104': {
        'move_player' : {
          'action' : this.actions.MOVE_PLAYER,
          'extra' : 'north', 
        }
      },
      '105': {
        'move_player' : {
          'action' : this.actions.MOVE_PLAYER,
          'extra' : 'north_east', 
        }
      },
      '39': {
        'move_player' : {
          'action' : this.actions.MOVE_PLAYER,
          'extra' : 'east', 
        }
      },
      '102': {
        'move_player' : {
          'action' : this.actions.MOVE_PLAYER,
          'extra' : 'east', 
        }
      },
      '99': {
        'move_player' : {
          'action' : this.actions.MOVE_PLAYER,
          'extra' : 'south_east', 
        }
      },
      '40': {
        'move_player' : {
          'action' : this.actions.MOVE_PLAYER,
          'extra' : 'south', 
        }
      },
      '98': {
        'move_player' : {
          'action' : this.actions.MOVE_PLAYER,
          'extra' : 'south', 
        }
      },
      '97': {
        'move_player' : {
          'action' : this.actions.MOVE_PLAYER,
          'extra' : 'south_west', 
        }
      },
      '37': {
        'move_player' : {
          'action' : this.actions.MOVE_PLAYER,
          'extra' : 'west', 
        }
      },
      '100': {
        'move_player' : {
          'action' : this.actions.MOVE_PLAYER,
          'extra' : 'west', 
        }
      },
      '103': {
        'move_player' : {
          'action' : this.actions.MOVE_PLAYER,
          'extra' : 'north_west', 
        }
      },
      '88' : {
        'move_player' : {
          'action' : this.actions.EXIT_GAME,
        }
      },
      '120' : {
        'move_player' : {
          'action' : this.actions.EXIT_GAME,
        }
      },
      '188' : {
        'move_player' : {
          'action' : this.actions.PICKUP_OBJECT,
        }
      },
      '190' : {
        'move_player' : {
          'action' : this.actions.DROP_OBJECT,
        }
      },
      '65' : {
        'pickup_object' : {
          'action' : this.actions.PICKUP_OBJECT,
          'extra' : 0
        },
        'drop_object' : {
          'action' : this.actions.DROP_OBJECT,
          'extra' : 0
        }
      },
      '66' : {
        'pickup_object' : {
          'action' : this.actions.PICKUP_OBJECT,
          'extra' : 1
        },
        'drop_object' : {
          'action' : this.actions.DROP_OBJECT,
          'extra' : 1
        }
      },
      '67' : {
        'pickup_object' : {
          'action' : this.actions.PICKUP_OBJECT,
          'extra' : 2
        },
        'drop_object' : {
          'action' : this.actions.DROP_OBJECT,
          'extra' : 2
        }
      },
    };

    console.log(this.inputs);

  }

  getInput(e) {
    var input;
    e = e || window.event;
    console.log(e.keyCode);
    console.log(window.input_context);

    if (this.inputs[e.keyCode][window.input_context] != undefined) {
      input = this.inputs[e.keyCode][window.input_context];
      console.log('dispatch');
      this.win.dispatchEvent(
        new CustomEvent("userInput", {
          bubbles: true,
          detail: { input: input },
        }),
      );
    }
    else {
      console.log('no input defined for ' + e.keyCode);
    }
  }


  handleUserInput(e) {
    console.log(e.detail.input);

    switch(e.detail.input.action) {
      case ClientAction.actions.MOVE_PLAYER:
        console.log(e.detail.input);
        console.log('emit');
        let direction = e.detail.input.extra;
        ClientAction.movePlayer(direction);
        break;
      case ClientAction.actions.EXIT_GAME:
        ClientAction.exitGame();
        break;
      case ClientAction.actions.PICKUP_OBJECT:
        ClientAction.pickupObject(e.detail.input.extra);
        break;
      case ClientAction.actions.DROP_OBJECT:
        ClientAction.dropObject(e.detail.input.extra);
        break;      
    }
  }

}