import { ProjectRule } from "./ProjectRule.js";
import { projectStatus } from "../utils/projectStatus.js";
class projectState {
    static _instance;
    projects = [];
    _listeners = [];
    _localStorageProject = localStorage.getItem("projects") ? JSON.parse(localStorage.getItem("projects")) : [];
    constructor() {
        this.projects = this._localStorageProject;
    }
    static getInstance() {
        if (!this._instance) {
            this._instance = new projectState();
        }
        return this._instance;
    }
    createProject(title, desc) {
        const newProject = new ProjectRule(Math.random().toString(), title, desc, projectStatus.initial);
        this.projects.push(newProject);
        this._runListner();
        localStorage.setItem("projects", JSON.stringify(this.projects));
    }
    deleteProject(projectId) {
        const afterDelete = this.projects.filter((project) => {
            return project.id !== projectId;
        });
        this.projects = afterDelete;
        localStorage.setItem("projects", JSON.stringify(this.projects));
        this._runListner();
    }
    changeProjectStatus(projectId, newStatus) {
        const project = this.projects.find((p) => p.id === projectId);
        if (project && project.status !== newStatus) {
            project.status = newStatus ? newStatus : project.status;
            this._runListner();
            localStorage.setItem("projects", JSON.stringify(this.projects)); // * add all projects in local storage
        }
    }
    renameProjectStatus(oldStatus, newStatus) {
        let changed = false;
        for (const project of this.projects) {
            if (project.status === oldStatus) {
                project.status = newStatus;
                changed = true;
            }
        }
        if (changed) {
            localStorage.setItem("projects", JSON.stringify(this.projects));
            this._runListner();
        }
    }
    deleteProjectsByStatus(status) {
        this.projects = this.projects.filter((project) => project.status !== status);
        localStorage.setItem("projects", JSON.stringify(this.projects));
        this._runListner();
    }
    assignProject(projectId, memberName) {
        const project = this.projects.find((p) => p.id === projectId);
        if (project) {
            project.assignedTo = memberName;
            localStorage.setItem("projects", JSON.stringify(this.projects));
            this._runListner();
        }
    }
    unassignMember(memberName) {
        let changed = false;
        for (const project of this.projects) {
            if (project.assignedTo === memberName) {
                project.assignedTo = "";
                changed = true;
            }
        }
        if (changed) {
            localStorage.setItem("projects", JSON.stringify(this.projects));
        }
        this._runListner();
    }
    refresh() {
        this._runListner();
    }
    _runListner() {
        for (const listener of this._listeners) {
            listener([...this.projects]);
        }
    }
    addListener(listener) {
        this._listeners.push(listener);
    }
}
export const projectStates = projectState.getInstance();
//# sourceMappingURL=projectState.js.map