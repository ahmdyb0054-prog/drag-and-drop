import { autoBind } from "../Derctors/autoBind.js";
import { Modal } from "./Modal.js";
import { projectStates } from "../store/projectState.js";

export class Team {
  private _form: HTMLFormElement;
  private _input: HTMLInputElement;
  private _listEl: HTMLUListElement;
  private _counterEl: HTMLSpanElement;
  private static readonly _storageKey = "teamMembers";
  public static readonly maxMembers = 7;

  constructor() {
    this._form = document.getElementById("team-form")! as HTMLFormElement;
    this._input = document.getElementById("team-member-input")! as HTMLInputElement;
    this._listEl = document.getElementById("team-members-list")! as HTMLUListElement;
    this._counterEl = document.getElementById("team-counter")! as HTMLSpanElement;

    this._renderMembers();
    this._form.addEventListener("submit", this._handleAddMember);
  }

  public static getMembers(): string[] {
    const raw = localStorage.getItem(Team._storageKey);
    return raw ? JSON.parse(raw) : [];
  }

  public static saveMembers(members: string[]): void {
    localStorage.setItem(Team._storageKey, JSON.stringify(members));
  }

  private _renderMembers(): void {
    const members = Team.getMembers();
    this._counterEl.textContent = `${members.length} / ${Team.maxMembers}`;
    this._listEl.innerHTML = "";

    members.forEach((member, index) => {
      const isLeader = index === 0;
      const li = document.createElement("li");
      li.className = "team-member-item";

      const nameSpan = document.createElement("span");
      nameSpan.className = "member-name";
      const iconClass = isLeader ? "bx-crown" : "bx-user";
      const roleClass = isLeader ? "role-leader" : "role-member";
      const roleLabel = isLeader ? "Leader" : "Member";
      nameSpan.innerHTML = `<i class="bx ${iconClass}"></i> ${member} <span class="role-badge ${roleClass}">${roleLabel}</span>`;

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "member-delete";
      deleteBtn.title = "Remove member";
      deleteBtn.innerHTML = `<i class="bx bx-trash"></i>`;
      deleteBtn.addEventListener("click", () => this._deleteMember(member));

      li.appendChild(nameSpan);
      li.appendChild(deleteBtn);
      this._listEl.appendChild(li);
    });
  }

  @autoBind
  private _handleAddMember(e: Event): void {
    e.preventDefault();

    const name = this._input.value.trim();
    if (!name) {
      Modal.alert("Notice", "Please enter a team member name");
      return;
    }

    const members = Team.getMembers();
    if (members.length >= Team.maxMembers) {
      Modal.alert("Team Full", `Maximum limit is ${Team.maxMembers} team members.`);
      return;
    }

    const exists = members.some((m) => m.toLowerCase() === name.toLowerCase());
    if (exists) {
      Modal.alert("Notice", "This team member already exists.");
      return;
    }

    members.push(name);
    Team.saveMembers(members);
    this._input.value = "";
    this._renderMembers();
    projectStates.refresh();
    Modal.success("تم الإضافة بنجاح");
  }

  private _deleteMember(memberName: string): void {
    Modal.confirm(
      "Remove Member",
      `Remove "${memberName}" from the team?`,
      () => {
        const updated = Team.getMembers().filter((m) => m !== memberName);
        Team.saveMembers(updated);
        this._renderMembers();
        projectStates.unassignMember(memberName);
      },
      "Remove"
    );
  }
}

