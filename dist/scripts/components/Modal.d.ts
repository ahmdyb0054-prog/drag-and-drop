export declare class Modal {
    private static _createOverlay;
    static alert(title: string, message: string): void;
    static confirm(title: string, message: string, onConfirm: () => void, confirmText?: string): void;
    static prompt(title: string, label: string, defaultValue: string, onSubmit: (value: string) => void): void;
    static success(message?: string): void;
}
//# sourceMappingURL=Modal.d.ts.map