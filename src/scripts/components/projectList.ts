import { Base } from "./base.js";
import { projectStates } from "../store/projectState.js";
import { ProjectRule } from "../store/ProjectRule.js";
import { projecting } from "./project.js";
import { autoBind } from "../Derctors/autoBind.js";
import { AddList } from "./AddList.js";
import { Modal } from "./Modal.js";



export class projectList extends Base<HTMLDivElement>{
    private _isDeleted = false;

    constructor(private _status:string){
        super('project-list','project-lists-page',false,`${_status}-project`)
     

        this.renderContent();

        const rawProjects = localStorage.getItem("projects");
        if (rawProjects) {
            const savedprojects = JSON.parse(rawProjects);
            this._showProject(savedprojects);
        }

      projectStates.addListener((projects:ProjectRule[])=>{
       if (this._isDeleted) return;

       this._showProject(projects)
      }
    )

             this._runDragg()

    } 
    private renderContent():void{
       const title =this._element.querySelector("h2") as HTMLHeadingElement;
       const list = this._element.querySelector(".projects-list") as HTMLDivElement;
       list.id =`${this._status}-list`
       title.textContent = `${this._status.replace(/-/g, " ")} Projects`;

       if (!AddList.defaultLists.includes(this._status)) {
         const header = this._element.querySelector(".title-header") as HTMLDivElement;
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

    @autoBind
    private _renameList(): void {
      const currentName = this._status.replace(/-/g, " ");
      Modal.prompt("Rename List", "List Name", currentName, (newName) => {
        const newSlug = newName.toLowerCase().replace(/\s+/g, "-");
        if (newSlug === this._status) return;

        if (
          AddList.defaultLists.includes(newSlug) ||
          AddList.getCustomLists().includes(newSlug)
        ) {
          Modal.alert("Notice", "This list already exists");
          return;
        }

        const oldSlug = this._status;
        this._status = newSlug;
        this._element.id = `${newSlug}-project`;

        const list = this._element.querySelector(".projects-list") as HTMLDivElement;
        list.id = `${newSlug}-list`;

        const title = this._element.querySelector("h2") as HTMLHeadingElement;
        title.textContent = `${newSlug.replace(/-/g, " ")} Projects`;

        AddList.renameCustomList(oldSlug, newSlug);
        projectStates.renameProjectStatus(oldSlug, newSlug);
      });
    }

    @autoBind
    private _deleteList(): void {
      const displayName = this._status.replace(/-/g, " ");
      Modal.confirm(
        "Delete List",
        `Are you sure you want to delete "${displayName} Projects" list?`,
        () => {
          this._isDeleted = true;
          AddList.deleteCustomList(this._status);
          projectStates.deleteProjectsByStatus(this._status);
          this._element.remove();
        }
      );
    }
  
    private _renderProjects(projects:ProjectRule[]):void{
        const projectList = document.getElementById(`${this._status}-list`)! as HTMLDivElement ;
        projectList.innerHTML="";
            for(const project of projects){
            new projecting(`${this._status}-list`,project)
             
                       }
                       
    }
    private _showProject(projects:ProjectRule[]){
        const filterprojects = this._filtration(projects);
         this._renderProjects(filterprojects);

    }
    
    private _filtration(projects:ProjectRule[]){
        return projects.filter((project:ProjectRule)=> project.status === this._status);
    }
    private _runDragg():void{
        this._element.addEventListener('dragover',this._dragover)

        this._element.addEventListener('drop',this._dragDrop)
    }
     @autoBind
    private _dragover(e:DragEvent):void{
        e.preventDefault()
    }
     
   
    @autoBind
    private _dragDrop(e:DragEvent):void{
        const projectId = e.dataTransfer!.getData("text/plain");
        projectStates.changeProjectStatus(projectId, this._status);
    }
}
