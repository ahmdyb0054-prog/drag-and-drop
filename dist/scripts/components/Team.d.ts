export declare class Team {
    private _form;
    private _input;
    private _listEl;
    private _counterEl;
    private static readonly _storageKey;
    static readonly maxMembers = 7;
    constructor();
    static getMembers(): string[];
    static saveMembers(members: string[]): void;
    private _renderMembers;
    private _handleAddMember;
    private _deleteMember;
}
//# sourceMappingURL=Team.d.ts.map