export class Modal {
    static _createOverlay(title) {
        const existing = document.getElementById("custom-modal-overlay");
        if (existing)
            existing.remove();
        const overlay = document.createElement("div");
        overlay.id = "custom-modal-overlay";
        overlay.className = "popup_container";
        const popup = document.createElement("div");
        popup.className = "popup";
        const header = document.createElement("div");
        header.className = "header";
        const heading = document.createElement("h4");
        heading.textContent = title;
        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "close";
        closeBtn.innerHTML = "<i class='bx bx-x'></i>";
        const content = document.createElement("div");
        content.className = "content";
        const footer = document.createElement("div");
        footer.className = "popup-footer";
        header.appendChild(heading);
        header.appendChild(closeBtn);
        popup.appendChild(header);
        popup.appendChild(content);
        popup.appendChild(footer);
        overlay.appendChild(popup);
        document.body.appendChild(overlay);
        const onKeyDown = (e) => {
            if (e.key === "Escape")
                close();
        };
        const close = () => {
            document.removeEventListener("keydown", onKeyDown);
            overlay.remove();
        };
        closeBtn.addEventListener("click", close);
        overlay.addEventListener("click", (e) => {
            if (e.target === overlay)
                close();
        });
        document.addEventListener("keydown", onKeyDown);
        return { overlay, content, footer, close };
    }
    static alert(title, message) {
        const { content, footer, close } = Modal._createOverlay(title);
        const p = document.createElement("p");
        p.className = "desc_popup";
        p.textContent = message;
        content.appendChild(p);
        const okBtn = document.createElement("button");
        okBtn.type = "button";
        okBtn.className = "modal-btn modal-btn-primary";
        okBtn.textContent = "OK";
        okBtn.addEventListener("click", close);
        footer.appendChild(okBtn);
        okBtn.focus();
    }
    static confirm(title, message, onConfirm, confirmText = "Delete") {
        const { content, footer, close } = Modal._createOverlay(title);
        const p = document.createElement("p");
        p.className = "desc_popup";
        p.textContent = message;
        content.appendChild(p);
        const cancelBtn = document.createElement("button");
        cancelBtn.type = "button";
        cancelBtn.className = "modal-btn modal-btn-secondary";
        cancelBtn.textContent = "Cancel";
        cancelBtn.addEventListener("click", close);
        const confirmBtn = document.createElement("button");
        confirmBtn.type = "button";
        confirmBtn.className = "modal-btn modal-btn-danger";
        confirmBtn.textContent = confirmText;
        confirmBtn.addEventListener("click", () => {
            close();
            onConfirm();
        });
        footer.appendChild(cancelBtn);
        footer.appendChild(confirmBtn);
        confirmBtn.focus();
    }
    static prompt(title, label, defaultValue, onSubmit) {
        const { content, footer, close } = Modal._createOverlay(title);
        const form = document.createElement("form");
        form.className = "modal-form";
        const fieldLabel = document.createElement("label");
        fieldLabel.textContent = label;
        fieldLabel.htmlFor = "modal-prompt-input";
        const input = document.createElement("input");
        input.id = "modal-prompt-input";
        input.type = "text";
        input.value = defaultValue;
        form.appendChild(fieldLabel);
        form.appendChild(input);
        content.appendChild(form);
        const cancelBtn = document.createElement("button");
        cancelBtn.type = "button";
        cancelBtn.className = "modal-btn modal-btn-secondary";
        cancelBtn.textContent = "Cancel";
        cancelBtn.addEventListener("click", close);
        const saveBtn = document.createElement("button");
        saveBtn.type = "button";
        saveBtn.className = "modal-btn modal-btn-primary";
        saveBtn.textContent = "Save";
        const submitValue = () => {
            const val = input.value.trim();
            close();
            if (val)
                onSubmit(val);
        };
        saveBtn.addEventListener("click", submitValue);
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            submitValue();
        });
        footer.appendChild(cancelBtn);
        footer.appendChild(saveBtn);
        input.focus();
        input.select();
    }
    static success(message = "تم الإضافة بنجاح") {
        const existing = document.getElementById("custom-modal-overlay");
        if (existing)
            existing.remove();
        const overlay = document.createElement("div");
        overlay.id = "custom-modal-overlay";
        overlay.className = "popup_container";
        const popup = document.createElement("div");
        popup.className = "popup popup-success";
        const icon = document.createElement("i");
        icon.className = "bx bx-check-circle success-icon";
        const text = document.createElement("p");
        text.className = "success-message";
        text.textContent = message;
        popup.appendChild(icon);
        popup.appendChild(text);
        overlay.appendChild(popup);
        document.body.appendChild(overlay);
        const close = () => {
            overlay.remove();
        };
        const timer = window.setTimeout(close, 1600);
        overlay.addEventListener("click", () => {
            window.clearTimeout(timer);
            close();
        });
    }
}
//# sourceMappingURL=Modal.js.map