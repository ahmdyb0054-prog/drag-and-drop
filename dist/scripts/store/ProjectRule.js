export class ProjectRule {
    id;
    title;
    desc;
    status;
    assignedTo;
    constructor(id, title, desc, status, assignedTo = "") {
        this.id = id;
        this.title = title;
        this.desc = desc;
        this.status = status;
        this.assignedTo = assignedTo;
    }
}
//# sourceMappingURL=ProjectRule.js.map