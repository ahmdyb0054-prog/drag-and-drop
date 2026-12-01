var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { autoBind } from "../Derctors/autoBind.js";
import { projectList } from "./projectList.js";
import { Modal } from "./Modal.js";
export class AddList {
    _form;
    _input;
    static _storageKey = "customLists";
    static defaultLists = ["initial", "active", "finished"];
    constructor() {
        this._form = document.getElementById("add-list-form");
        this._input = document.getElementById("new-list-input");
        this._renderSavedLists();
        this._form.addEventListener("submit", this._handleAddList);
    }
    static getCustomLists() {
        const raw = localStorage.getItem(AddList._storageKey);
        return raw ? JSON.parse(raw) : [];
    }
    static saveCustomLists(lists) {
        localStorage.setItem(AddList._storageKey, JSON.stringify(lists));
    }
    static renameCustomList(oldSlug, newSlug) {
        const lists = AddList.getCustomLists().map((item) => (item === oldSlug ? newSlug : item));
        AddList.saveCustomLists(lists);
    }
    static deleteCustomList(slug) {
        const lists = AddList.getCustomLists().filter((item) => item !== slug);
        AddList.saveCustomLists(lists);
    }
    _renderSavedLists() {
        for (const listName of AddList.getCustomLists()) {
            new projectList(listName);
        }
    }
    _handleAddList(e) {
        e.preventDefault();
        const rawName = this._input.value.trim();
        if (!rawName) {
            Modal.alert("Notice", "Please enter a list name");
            return;
        }
        const slug = rawName.toLowerCase().replace(/\s+/g, "-");
        const customLists = AddList.getCustomLists();
        if (AddList.defaultLists.includes(slug) || customLists.includes(slug)) {
            Modal.alert("Notice", "This list already exists");
            return;
        }
        customLists.push(slug);
        AddList.saveCustomLists(customLists);
        new projectList(slug);
        this._input.value = "";
        Modal.success("تم الإضافة بنجاح");
    }
}
__decorate([
    autoBind
], AddList.prototype, "_handleAddList", null);
//# sourceMappingURL=AddList.js.map