var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Base } from "./base.js";
import { projectStates } from "../store/projectState.js";
import { projecting } from "./project.js";
import { autoBind } from "../Derctors/autoBind.js";
import { AddList } from "./AddList.js";
import { Modal } from "./Modal.js";
export class projectList extends Base {
    _status;
    _isDeleted = false;
    constructor(_status) {
        super('project-list', 'project-lists-page', false, `${_status}-project`);
        this._status = _status;
        this.renderContent();
        const rawProjects = localStorage.getItem("projects");
        if (rawProjects) {
            const savedprojects = JSON.parse(rawProjects);
            this._showProject(savedprojects);
        }
        projectStates.addListener((projects) => {
            if (this._isDeleted)
                return;
            this._showProject(projects);
        });
        this._runDragg();
    }
    renderContent() {
        const title = this._element.querySelector("h2");
        const list = this._element.querySelector(".projects-list");
        list.id = `${this._status}-list`;
        title.textContent = `${this._status.replace(/-/g, " ")} Projects`;
        if (!AddList.defaultLists.includes(this._status)) {
            const header = this._element.querySelector(".title-header");
            const actions = document.createElement("div");
            actions.className = "list-actions";
            const editBtn = document.createElement("button");
            editBtn.className = "list-edit";
            editBtn.type = "button";
            editBtn.title = "Rename list";
            editBtn.innerHTML = "<i class='bx bx-edit-alt'></i>";
            editBtn.addEventListener("click", this._renameList);
            const deleteBtn = document.createElement("button");
            deleteBtn.className = "list-delete";
            deleteBtn.type = "button";
            deleteBtn.title = "Delete list";
            deleteBtn.innerHTML = "<i class='bx bx-trash'></i>";
            deleteBtn.addEventListener("click", this._deleteList);
            actions.appendChild(editBtn);
            actions.appendChild(deleteBtn);
            header.appendChild(actions);
        }
    }
    _renameList() {
        const currentName = this._status.replace(/-/g, " ");
        Modal.prompt("Rename List", "List Name", currentName, (newName) => {
            const newSlug = newName.toLowerCase().replace(/\s+/g, "-");
            if (newSlug === this._status)
                return;
            if (AddList.defaultLists.includes(newSlug) ||
                AddList.getCustomLists().includes(newSlug)) {
                Modal.alert("Notice", "This list already exists");
                return;
            }
            const oldSlug = this._status;
            this._status = newSlug;
            this._element.id = `${newSlug}-project`;
            const list = this._element.querySelector(".projects-list");
            list.id = `${newSlug}-list`;
            const title = this._element.querySelector("h2");
            title.textContent = `${newSlug.replace(/-/g, " ")} Projects`;
            AddList.renameCustomList(oldSlug, newSlug);
            projectStates.renameProjectStatus(oldSlug, newSlug);
        });
    }
    _deleteList() {
        const displayName = this._status.replace(/-/g, " ");
        Modal.confirm("Delete List", `Are you sure you want to delete "${displayName} Projects" list?`, () => {
            this._isDeleted = true;
            AddList.deleteCustomList(this._status);
            projectStates.deleteProjectsByStatus(this._status);
            this._element.remove();
        });
    }
    _renderProjects(projects) {
        const projectList = document.getElementById(`${this._status}-list`);
        projectList.innerHTML = "";
        for (const project of projects) {
            new projecting(`${this._status}-list`, project);
        }
    }
    _showProject(projects) {
        const filterprojects = this._filtration(projects);
        this._renderProjects(filterprojects);
    }
    _filtration(projects) {
        return projects.filter((project) => project.status === this._status);
    }
    _runDragg() {
        this._element.addEventListener('dragover', this._dragover);
        this._element.addEventListener('drop', this._dragDrop);
    }
    _dragover(e) {
        e.preventDefault();
    }
    _dragDrop(e) {
        const projectId = e.dataTransfer.getData("text/plain");
        projectStates.changeProjectStatus(projectId, this._status);
    }
}
__decorate([
    autoBind
], projectList.prototype, "_renameList", null);
__decorate([
    autoBind
], projectList.prototype, "_deleteList", null);
__decorate([
    autoBind
], projectList.prototype, "_dragover", null);
__decorate([
    autoBind
], projectList.prototype, "_dragDrop", null);
//# sourceMappingURL=projectList.js.map