export class ProjectRule {
  constructor(
    public id: string,
    public title: string,
    public desc: string,
    public status: string,
    public assignedTo: string = ""
  ) {}
}
