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
</div>
  `;
}

}
