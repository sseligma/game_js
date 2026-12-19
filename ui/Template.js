import Map from './../model/map/Map.js';
export default class Template {

  constructor() {
  }

  html(t,params) {
    const template = document.createElement('template');
    template.innerHTML = this[t](params);
    return template.content.firstElementChild;
  }

  modal(params) {
    return `
    <div class="modal fade" id="ui-modal" tabindex="-1" aria-labelledby="ui-modal" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h1 class="modal-title fs-5" id="ui-modal-label">${params.title}</h1>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            ${params.body}
          </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        </div>
      </div>
    </div>
  </div>`;
  }

  inventoryList() {
    let items = game.player.inventory.pack;
    let keys = Object.keys(items);
    
    let html = `
      <ol type="a">
      ${keys.map((key,index) => `<li><a data-object-id="${key}" class="drop-object">${items[key].name}</a></li>`).join('')}
      </ol>
    `;

    return html;
  }

  objectList() {
    let location = game.actors[game.player_id].location;
    let object_data = Map.getObjectsAtLocation(location);
    let keys = Object.keys(object_data);
    
    let html = `
      <ol type="a">
      ${keys.map((key,index) => `<li><a data-object-id="${key}" class="pickup-object">${object_data[key].name}</a></li>`).join('')}
      </ol>
    `;

    return html;
  }

}
