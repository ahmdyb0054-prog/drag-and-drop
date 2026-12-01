import { Base } from "./base.js";
import { ProjectRule } from "../store/ProjectRule.js";
import { projectStates } from "../store/projectState.js";
import { autoBind } from "../Derctors/autoBind.js";
import { Modal } from "./Modal.js";
import { Team } from "./Team.js";

export class projecting extends Base<HTMLDivElement> {
  private _project: ProjectRule;

  constructor(projectlistid: string, project: ProjectRule) {
    super("project-item", projectlistid, false, project.id);
    this._project = project;
    this._renderproject();
    this._renderAssignDropdown();
    this._deleteProjects();
    this._runDragging();
  }

  private _renderproject(): void {
    const title = this._element.querySelector(".project_title")! as HTMLHeadingElement;
    const desc = this._element.querySelector(".project_desc")! as HTMLParagraphElement;

    title.textContent = this._project.title;
    desc.textContent = this._project.desc;
  }

  private _renderAssignDropdown(): void {
    const select = this._element.querySelector(".assign-select") as HTMLSelectElement | null;
    if (!select) return;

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

  private _deleteProjects(): void {
    const buttonDelete = this._element.querySelector(".delete")! as HTMLButtonElement;
    buttonDelete.addEventListener("click", this._handelDelete);
  }

  @autoBind
  private _handelDelete(): void {
    Modal.confirm(
      "Delete Project",
      `Are you sure you want to delete "${this._project.title}"?`,
      () => {
        projectStates.deleteProject(this._project.id);
      }
    );
  }

  private _runDragging(): void {
    this._element.addEventListener("dragstart", this._handelDragStart);
    this._element.addEventListener("dragend", this._handelDragEnd);
  }

  @autoBind
  private _handelDragStart(e: DragEvent): void {
    this._element.style.opacity = "0.6";
    e.dataTransfer!.setData("text/plain", this._project.id);
    e.dataTransfer!.effectAllowed = "move";
  }

  @autoBind
  private _handelDragEnd(): void {
    this._element.style.opacity = "1";
  }
}
