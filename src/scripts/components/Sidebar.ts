import { autoBind } from "../Derctors/autoBind.js";

export class Sidebar {
  private _sidebar: HTMLElement;
  private _toggleBtn: HTMLButtonElement;
  private _navItems: NodeListOf<HTMLButtonElement>;
  private _pages: NodeListOf<HTMLElement>;

  constructor() {
    this._sidebar = document.getElementById("sidebar")! as HTMLElement;
    this._toggleBtn = document.getElementById("sidebar-toggle")! as HTMLButtonElement;
    this._navItems = document.querySelectorAll(".nav-item");
    this._pages = document.querySelectorAll(".page");

    this._initEvents();
  }

  private _initEvents(): void {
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

  @autoBind
  private _toggleSidebar(): void {
    this._sidebar.classList.toggle("collapsed");
  }

  private _switchPage(pageId: string, activeBtn: HTMLButtonElement): void {
    this._navItems.forEach((item) => item.classList.remove("active"));
    activeBtn.classList.add("active");

    this._pages.forEach((page) => {
      if (page.id === `${pageId}-page`) {
        page.classList.add("active");
      } else {
        page.classList.remove("active");
      }
    });
  }
}

