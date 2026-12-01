import { ProjectRule } from "./ProjectRule.js";
import {listner} from "./listner.js"
import { projectStatus } from "../utils/projectStatus.js";
class projectState {
    

    private static _instance: projectState;
    private projects: ProjectRule[] = [];
     private _listeners: listner[] = [];
     private _localStorageProject:ProjectRule[]=localStorage.getItem("projects")?JSON.parse(localStorage.getItem("projects")!):[]
    
    constructor(){
        this.projects=this._localStorageProject

    }
    public static getInstance(): projectState {
     
        if (!this._instance)
        {
            this._instance = new projectState();
        }
        return this._instance;
    }
   

    public createProject(title: string, desc: string): void {
      
        const newProject = new ProjectRule(Math.random().toString(),
         title,
          desc,
           projectStatus.initial)

        this.projects.push(newProject);
        this._runListner()
        localStorage.setItem("projects", JSON.stringify(this.projects));
       
    }

  public deleteProject(projectId:string):void{
     const afterDelete = this.projects.filter((project:ProjectRule)=>{
        return project.id !== projectId;
     })
     this.projects=afterDelete
     localStorage.setItem("projects",JSON.stringify(this.projects))
     this._runListner()
  }
  public changeProjectStatus(
    projectId: string,
    newStatus: string | false
  ): void {
    const project = this.projects.find((p) => p.id === projectId);
    if (project && project.status !== newStatus) {
      project!.status = newStatus ? newStatus : project!.status;
      this._runListner();
      localStorage.setItem("projects", JSON.stringify(this.projects)); // * add all projects in local storage
    }
  }

  public renameProjectStatus(oldStatus: string, newStatus: string): void {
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

  public deleteProjectsByStatus(status: string): void {
    this.projects = this.projects.filter((project) => project.status !== status);
    localStorage.setItem("projects", JSON.stringify(this.projects));
    this._runListner();
  }

  public assignProject(projectId: string, memberName: string): void {
    const project = this.projects.find((p) => p.id === projectId);
    if (project) {
      project.assignedTo = memberName;
      localStorage.setItem("projects", JSON.stringify(this.projects));
      this._runListner();
    }
  }

  public unassignMember(memberName: string): void {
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

  public refresh(): void {
    this._runListner();
  }




    private _runListner(){
         for (const listener of this._listeners) {
            listener([...this.projects]);
        }
    }

    public addListener(listener: listner) {
        this._listeners.push(listener);
    }
      
 }
  
  export const projectStates = projectState.getInstance();