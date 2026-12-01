var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { autoBind } from "../Derctors/autoBind.js";
import { Modal } from "./Modal.js";
import { projectStates } from "../store/projectState.js";
export class Team {
    _form;
    _input;
    _listEl;
    _counterEl;
    static _storageKey = "teamMembers";
    static maxMembers = 7;
    constructor() {
        this._form = document.getElementById("team-form");
        this._input = document.getElementById("team-member-input");
        this._listEl = document.getElementById("team-members-list");
        this._counterEl = document.getElementById("team-counter");
        this._renderMembers();
        this._form.addEventListener("submit", this._handleAddMember);
    }
    static getMembers() {
        const raw = localStorage.getItem(Team._storageKey);
        return raw ? JSON.parse(raw) : [];
    }
    static saveMembers(members) {
        localStorage.setItem(Team._storageKey, JSON.stringify(members));
    }
    _renderMembers() {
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
    _handleAddMember(e) {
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
    _deleteMember(memberName) {
        Modal.confirm("Remove Member", `Remove "${memberName}" from the team?`, () => {
            const updated = Team.getMembers().filter((m) => m !== memberName);
            Team.saveMembers(updated);
            this._renderMembers();
            projectStates.unassignMember(memberName);
        }, "Remove");
    }
}
__decorate([
    autoBind
], Team.prototype, "_handleAddMember", null);
//# sourceMappingURL=Team.js.map