export class Base<T extends HTMLElement> {
  private _template!: HTMLTemplateElement;
  private _hoist!: HTMLDivElement;
  protected _element: T;

  constructor(
    private _templateId: string,
    private _hoistId: string,
    private _position: boolean,
    private _elementId: string 
  ) {

    // @desc target :template and hoist
    // @param _templateId : template id
    // @param _hoistId : hoist id
    // @return template and hoist elements
    
   

  const [template, _] = this._targetElment(this._templateId,this._hoistId)

   
    const templateContent = document.importNode(this._template.content, true);
    this._element = templateContent.firstElementChild! as T;

    if (this._elementId) {
      this._element.id = this._elementId;
    }

    this._insertElement(this._position);
  }

  private _insertElement(position: boolean) {
    const isInsert = position ? "afterbegin" : "beforeend";
    this._hoist.insertAdjacentElement(isInsert, this._element);
  }
  
    private _targetElment(templateId: string,hoistId: string,):[HTMLTemplateElement, HTMLDivElement]{
         this._template = document.getElementById(templateId)! as HTMLTemplateElement;
         
          this._hoist = document.getElementById(hoistId)! as HTMLDivElement;
          return[this._template,this._hoist]

    }
    
}


    
   
