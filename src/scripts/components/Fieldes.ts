import { Base } from "./base.js";
import { assignvalidation, handleError } from "../utils/validation/validHelper.js";
import { projectStates } from "../store/projectState.js";
import { autoBind } from "../Derctors/autoBind.js";
import { Modal } from "./Modal.js";
export class Fieldes extends Base<HTMLFormElement> {
  constructor() {
    super("fields", "add-project-page", true, "form");
  
    this._addProject();
  }
     @autoBind
  private _hadelAddproject(e: Event): void {
    e.preventDefault(); 

    const [titleInput, decsInput] = this._getinput();
    const [titleValue, decsValue] = this._getValues(titleInput!, decsInput!);

    if (this._validateValue(titleValue!, decsValue!)) {
      projectStates.createProject(titleValue!, decsValue!);
      this._clearInputsValues(titleInput!, decsInput!);
      Modal.success("تم الإضافة بنجاح");
    }
  }

  private _addProject(): void {
    this._element.addEventListener("submit", this._hadelAddproject);
  }

  private _getinput(): HTMLInputElement[] {
    const titleInput = document.getElementById("title")! as HTMLInputElement;
    const decsInput = document.getElementById("desc")! as HTMLInputElement;
    return [titleInput, decsInput];
  }

  private _getValues(titleInput: HTMLInputElement, decsInput: HTMLInputElement): string[] {
    const titleValue = titleInput.value;
    const decValue = decsInput.value;
    return [titleValue, decValue];
  }

  private _validateValue(titleValue: string, decsValue: string): boolean {
    const [titleRule, decsRule] = assignvalidation(titleValue, decsValue);
    const titleError = handleError(titleRule!);
    const decsError = handleError(decsRule!);

    if (titleError.length) {
      Modal.alert("Validation Error", titleError);
      return false;
    } else if (decsError.length) {
      Modal.alert("Validation Error", decsError);
      return false;
    }

    return true;
  }
  private _clearInputsValues(
  titleInput: HTMLInputElement,
  descInput: HTMLInputElement
): void {
  titleInput.value = "";
  descInput.value = "";
}







}