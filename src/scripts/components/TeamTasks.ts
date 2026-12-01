import { ProjectRule } from "../store/ProjectRule.js";
import { projectStates } from "../store/projectState.js";
import { Team } from "./Team.js";

export class TeamTasks {
  private _container: HTMLDivElement;

  constructor() {
    this._container = document.getElementById("team-tasks-page")! as HTMLDivElement;

    const rawProjects = localStorage.getItem("projects");
    const initialProjects: ProjectRule[] = rawProjects ? JSON.parse(rawProjects) : [];
    this._render(initialProjects);

    projectStates.addListener((projects: ProjectRule[]) => {
      this._render(projects);
    });
  }

  private _render(projects: ProjectRule[]): void {
    const members = Team.getMembers();
    this._container.innerHTML = "";

    if (members.length === 0) {
      const emptyCard = document.createElement("div");
      emptyCard.className = "team-empty";
      emptyCard.textContent = "No team members yet. Add members from the Team page.";
      this._container.appendChild(emptyCard);
      return;
    }

    members.forEach((member, index) => {
      const isLeader = index === 0;
      const memberTasks = projects.filter((p) => p.assignedTo === member);

      const column = document.createElement("div");
      column.className = "projects";

      const header = document.createElement("div");
      header.className = "title-header team-task-header";

      const title = document.createElement("h2");
      title.className = "title";
      const iconClass = isLeader ? "bx-crown" : "bx-user";
      const roleClass = isLeader ? "role-leader" : "role-member";
      const roleLabel = isLeader ? "Leader" : "Member";
      title.innerHTML = `<i class="bx ${iconClass}"></i> ${member} <span class="role-badge ${roleClass}">${roleLabel}</span>`;

      const countBadge = document.createElement("span");
      countBadge.className = "team-counter";
      countBadge.textContent = memberTasks.length.toString();

      header.appendChild(title);
      header.appendChild(countBadge);

      const list = document.createElement("div");
      list.className = "projects-list";

      if (memberTasks.length === 0) {
        const noTask = document.createElement("div");
        noTask.className = "no-tasks-msg";
        noTask.textContent = "No tasks assigned";
        list.appendChild(noTask);
      } else {
        for (const task of memberTasks) {
          const card = document.createElement("div");
          card.className = "project";

          const taskTitle = document.createElement("h2");
          taskTitle.className = "project_title";
          taskTitle.textContent = task.title;

          const taskDesc = document.createElement("p");
          taskDesc.className = "project_desc";
          taskDesc.textContent = task.desc;

          const statusBadge = document.createElement("span");
          statusBadge.className = "task-status-badge";
          statusBadge.textContent = task.status.replace(/-/g, " ");

          card.appendChild(taskTitle);
          card.appendChild(taskDesc);
          card.appendChild(statusBadge);
          list.appendChild(card);
        }
      }

      column.appendChild(header);
      column.appendChild(list);
      this._container.appendChild(column);
    });
  }
}

