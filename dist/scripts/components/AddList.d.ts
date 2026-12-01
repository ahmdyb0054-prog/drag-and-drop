export declare class AddList {
    private _form;
    private _input;
    private static readonly _storageKey;
    static readonly defaultLists: string[];
    constructor();
    static getCustomLists(): string[];
    static saveCustomLists(lists: string[]): void;
    static renameCustomList(oldSlug: string, newSlug: string): void;
    static deleteCustomList(slug: string): void;
    private _renderSavedLists;
    private _handleAddList;
}
//# sourceMappingURL=AddList.d.ts.map