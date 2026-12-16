import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { listCourses, loadCourse, preferredCourse } from "./lib/course.js";
import { initStorage } from "./lib/db.js";
import { loadPersisted } from "./lib/persistence.js";
import { defaultState } from "./lib/store.js";

const root = createRoot(document.getElementById("root"));

async function boot() {
  const courses = await listCourses();
  const entry = preferredCourse(courses);
  await loadCourse(entry);
  const storage = await initStorage();
  const { state, revlog, migratedFrom } = await loadPersisted(entry.id, defaultState);
  root.render(<App courses={courses} initialState={state} initialRevlog={revlog} storage={storage} migratedFrom={migratedFrom} />);
}

boot().catch((e) => {
  console.error(e);
  root.render(
    <div style={{ padding: 40, color: "#ff6961", fontFamily: "system-ui" }}>
      BA Coach kon niet starten: {String(e?.message || e)}. Draai <code>npm run questions</code> en herlaad de pagina.
    </div>,
  );
});
