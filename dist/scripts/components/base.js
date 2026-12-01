export class Base {
    _templateId;
    _hoistId;
    _position;
    _elementId;
    _template;
    _hoist;
    _element;
    constructor(_templateId, _hoistId, _position, _elementId) {
        // @desc target :template and hoist
        // @param _templateId : template id
        // @param _hoistId : hoist id
        // @return template and hoist elements
        this._templateId = _templateId;
        this._hoistId = _hoistId;
        this._position = _position;
        this._elementId = _elementId;
        const [template, _] = this._targetElment(this._templateId, this._hoistId);
        const templateContent = document.importNode(this._template.content, true);
        this._element = templateContent.firstElementChild;
        if (this._elementId) {
            this._element.id = this._elementId;
        }
        this._insertElement(this._position);
    }
    _insertElement(position) {
        const isInsert = position ? "afterbegin" : "beforeend";
        this._hoist.insertAdjacentElement(isInsert, this._element);
    }
    _targetElment(templateId, hoistId) {
        this._template = document.getElementById(templateId);
        this._hoist = document.getElementById(hoistId);
        return [this._template, this._hoist];
    }
}
//# sourceMappingURL=base.js.map