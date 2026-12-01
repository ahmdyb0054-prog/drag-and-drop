var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Base } from "./base.js";
import { projectStates } from "../store/projectState.js";
import { autoBind } from "../Derctors/autoBind.js";
import { Modal } from "./Modal.js";
import { Team } from "./Team.js";
export class projecting extends Base {
    _project;
    constructor(projectlistid, project) {
        super("project-item", projectlistid, false, project.id);
        this._project = project;
        this._renderproject();
        this._renderAssignDropdown();
        this._deleteProjects();
        this._runDragging();
    }
    _renderproject() {
        const title = this._element.querySelector(".project_title");
        const desc = this._element.querySelector(".project_desc");
        title.textContent = this._project.title;
        desc.textContent = this._project.desc;
    }
    _renderAssignDropdown() {
        const select = this._element.querySelector(".assign-select");
        if (!select)
            return;
        const members = Team.getMembers();
        select.innerHTML = "";
        const defaultOpt = document.createElement("option");
        defaultOpt.value = "";
        defaultOpt.textContent = members.length ? "Send to team..." : "No team members";
        select.appendChild(defaultOpt);
        members.forEach((member, index) => {
            const opt = document.createElement("option");
            opt.value = member;
            opt.textContent = index === 0 ? `${member} (Leader)` : `${member} (Member)`;
            select.appendChild(opt);
        });
        select.value = this._project.assignedTo || "";
        select.addEventListener("change", () => {
            projectStates.assignProject(this._project.id, select.value);
        });
    }
    _deleteProjects() {
        const buttonDelete = this._element.querySelector(".delete");
        buttonDelete.addEventListener("click", this._handelDelete);
    }
    _handelDelete() {
        Modal.confirm("Delete Project", `Are you sure you want to delete "${this._project.title}"?`, () => {
            projectStates.deleteProject(this._project.id);
        });
    }
    _runDragging() {
        this._element.addEventListener("dragstart", this._handelDragStart);
        this._element.addEventListener("dragend", this._handelDragEnd);
    }
    _handelDragStart(e) {
        this._element.style.opacity = "0.6";
        e.dataTransfer.setData("text/plain", this._project.id);
        e.dataTransfer.effectAllowed = "move";
    }
    _handelDragEnd() {
        this._element.style.opacity = "1";
    }
}
__decorate([
    autoBind
], projecting.prototype, "_handelDelete", null);
__decorate([
    autoBind
], projecting.prototype, "_handelDragStart", null);
__decorate([
    autoBind
], projecting.prototype, "_handelDragEnd", null);
//# sourceMappingURL=project.js.map