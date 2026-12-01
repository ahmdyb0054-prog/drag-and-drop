var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { autoBind } from "../Derctors/autoBind.js";
export class Sidebar {
    _sidebar;
    _toggleBtn;
    _navItems;
    _pages;
    constructor() {
        this._sidebar = document.getElementById("sidebar");
        this._toggleBtn = document.getElementById("sidebar-toggle");
        this._navItems = document.querySelectorAll(".nav-item");
        this._pages = document.querySelectorAll(".page");
        this._initEvents();
    }
    _initEvents() {
        this._toggleBtn.addEventListener("click", this._toggleSidebar);
        this._navItems.forEach((btn) => {
            btn.addEventListener("click", () => {
                const targetPage = btn.dataset.page;
                if (targetPage) {
                    this._switchPage(targetPage, btn);
                }
            });
        });
    }
    _toggleSidebar() {
        this._sidebar.classList.toggle("collapsed");
    }
    _switchPage(pageId, activeBtn) {
        this._navItems.forEach((item) => item.classList.remove("active"));
        activeBtn.classList.add("active");
        this._pages.forEach((page) => {
            if (page.id === `${pageId}-page`) {
                page.classList.add("active");
            }
            else {
                page.classList.remove("active");
            }
        });
    }
}
__decorate([
    autoBind
], Sidebar.prototype, "_toggleSidebar", null);
//# sourceMappingURL=Sidebar.js.map