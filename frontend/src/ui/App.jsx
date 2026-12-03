import { useEffect, useState } from "react";
import useStudents from "./hooks/useStudents";
import Dashboard from "./pages/Dashboard";
import StudentsPage from "./pages/StudentsPage";
import { Icon } from "./components/Icon";
import "./styles/app.css";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
  const data = useStudents();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const navigate = (nextPage) => {
    setPage(nextPage);
    setSidebarOpen(false);
  };

  return (
    <div className="admin-shell">
      {sidebarOpen && <button className="sidebar-backdrop" aria-label="Close menu" onClick={() => setSidebarOpen(false)} />}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="brand"><span className="brand-mark">S</span><span>Scholar</span></div>
        <nav aria-label="Main navigation">
          <button className={page === "dashboard" ? "active" : ""} onClick={() => navigate("dashboard")}><Icon name="grid" />Dashboard</button>
          <button className={page === "students" ? "active" : ""} onClick={() => navigate("students")}><Icon name="users" />Students</button>
        </nav>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setSidebarOpen(true)}><Icon name="menu" /></button>
          <div><p className="topbar-label">School administration</p><strong>{page === "dashboard" ? "Dashboard" : "Student directory"}</strong></div>
          <button className="icon-button" aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`} onClick={() => setTheme(theme === "light" ? "dark" : "light")}><Icon name={theme === "light" ? "moon" : "sun"} /></button>
        </header>

        <main className="content">
          {page === "dashboard" ? <Dashboard {...data} onStudents={() => navigate("students")} /> : <StudentsPage {...data} />}
        </main>
      </div>
    </div>
  );
}
