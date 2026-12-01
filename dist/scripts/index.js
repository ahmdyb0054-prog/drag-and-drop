import { Fieldes } from "./components/Fieldes.js";
import { projectList } from "./components/projectList.js";
import { Sidebar } from "./components/Sidebar.js";
import { AddList } from "./components/AddList.js";
import { Team } from "./components/Team.js";
import { TeamTasks } from "./components/TeamTasks.js";
new Sidebar();
new Team();
new Fieldes();
new projectList("initial");
new projectList("active");
new projectList("finished");
new AddList();
new TeamTasks();
//# sourceMappingURL=index.js.map