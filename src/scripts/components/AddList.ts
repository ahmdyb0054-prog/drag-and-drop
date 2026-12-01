import { autoBind } from "../Derctors/autoBind.js";
import { projectList } from "./projectList.js";
import { Modal } from "./Modal.js";

export class AddList {
  private _form: HTMLFormElement;
  private _input: HTMLInputElement;
  private static readonly _storageKey = "customLists";
  public static readonly defaultLists = ["initial", "active", "finished"];

  constructor() {
    this._form = document.getElementById("add-list-form")! as HTMLFormElement;
    this._input = document.getElementById("new-list-input")! as HTMLInputElement;

    this._renderSavedLists();
    this._form.addEventListener("submit", this._handleAddList);
  }

  public static getCustomLists(): string[] {
    const raw = localStorage.getItem(AddList._storageKey);
    return raw ? JSON.parse(raw) : [];
  }

  public static saveCustomLists(lists: string[]): void {
    localStorage.setItem(AddList._storageKey, JSON.stringify(lists));
  }

  public static renameCustomList(oldSlug: string, newSlug: string): void {
    const lists = AddList.getCustomLists().map((item) => (item === oldSlug ? newSlug : item));
    AddList.saveCustomLists(lists);
  }

  public static deleteCustomList(slug: string): void {
    const lists = AddList.getCustomLists().filter((item) => item !== slug);
    AddList.saveCustomLists(lists);
  }

  private _renderSavedLists(): void {
    for (const listName of AddList.getCustomLists()) {
      new projectList(listName);
    }
  }

  @autoBind
  private _handleAddList(e: Event): void {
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
