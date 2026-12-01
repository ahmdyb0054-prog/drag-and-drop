var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Base } from "./base.js";
import { assignvalidation, handleError } from "../utils/validation/validHelper.js";
import { projectStates } from "../store/projectState.js";
import { autoBind } from "../Derctors/autoBind.js";
import { Modal } from "./Modal.js";
export class Fieldes extends Base {
    constructor() {
        super("fields", "add-project-page", true, "form");
        this._addProject();
    }
    _hadelAddproject(e) {
        e.preventDefault();
        const [titleInput, decsInput] = this._getinput();
        const [titleValue, decsValue] = this._getValues(titleInput, decsInput);
        if (this._validateValue(titleValue, decsValue)) {
            projectStates.createProject(titleValue, decsValue);
            this._clearInputsValues(titleInput, decsInput);
            Modal.success("تم الإضافة بنجاح");
        }
    }
    _addProject() {
        this._element.addEventListener("submit", this._hadelAddproject);
    }
    _getinput() {
        const titleInput = document.getElementById("title");
        const decsInput = document.getElementById("desc");
        return [titleInput, decsInput];
    }
    _getValues(titleInput, decsInput) {
        const titleValue = titleInput.value;
        const decValue = decsInput.value;
        return [titleValue, decValue];
    }
    _validateValue(titleValue, decsValue) {
        const [titleRule, decsRule] = assignvalidation(titleValue, decsValue);
        const titleError = handleError(titleRule);
        const decsError = handleError(decsRule);
        if (titleError.length) {
            Modal.alert("Validation Error", titleError);
            return false;
        }
        else if (decsError.length) {
            Modal.alert("Validation Error", decsError);
            return false;
        }
        return true;
    }
    _clearInputsValues(titleInput, descInput) {
        titleInput.value = "";
        descInput.value = "";
    }
}
__decorate([
    autoBind
], Fieldes.prototype, "_hadelAddproject", null);
//# sourceMappingURL=Fieldes.js.map