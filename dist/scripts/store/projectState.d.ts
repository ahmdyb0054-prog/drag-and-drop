import { listner } from "./listner.js";
declare class projectState {
    private static _instance;
    private projects;
    private _listeners;
    private _localStorageProject;
    constructor();
    static getInstance(): projectState;
    createProject(title: string, desc: string): void;
    deleteProject(projectId: string): void;
    changeProjectStatus(projectId: string, newStatus: string | false): void;
    renameProjectStatus(oldStatus: string, newStatus: string): void;
    deleteProjectsByStatus(status: string): void;
    assignProject(projectId: string, memberName: string): void;
    unassignMember(memberName: string): void;
    refresh(): void;
    private _runListner;
    addListener(listener: listner): void;
}
export declare const projectStates: projectState;
export {};
//# sourceMappingURL=projectState.d.ts.map