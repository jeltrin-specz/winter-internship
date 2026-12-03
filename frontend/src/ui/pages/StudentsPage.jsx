import { useMemo, useState } from "react";
import { Icon } from "../components/Icon";
import StudentFormPanel from "../components/StudentFormPanel";
import StudentProfilePanel from "../components/StudentProfilePanel";

const PAGE_SIZE = 8;

function initials(name) {
  return (name || "?").trim().split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
}

function Avatar({ student, large = false }) {
  return student.imageUrl
    ? <img className={large ? "avatar avatar-large" : "avatar"} src={student.imageUrl} alt={`${student.name} profile`} />
    : <span className={large ? "avatar avatar-large avatar-placeholder" : "avatar avatar-placeholder"}>{initials(student.name)}</span>;
}

export default function StudentsPage({ students, loading, error, saving, fetchStudents, saveStudent }) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("name");
  const [view, setView] = useState("table");
  const [page, setPage] = useState(1);
  const [form, setForm] = useState(null);
  const [profile, setProfile] = useState(null);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    const result = students.filter((student) => !term || student.name?.toLowerCase().includes(term) || student.email?.toLowerCase().includes(term));
    return [...result].sort((a, b) => sort === "age" ? Number(a.age) - Number(b.age) : (a.name || "").localeCompare(b.name || ""));
  }, [students, search, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  if (error) return <ServerState error={error} onRetry={fetchStudents} />;

  return (
    <div>
      <div className="page-heading">
        <div><p>Directory</p><h1>Students</h1></div>
        <button className="primary-button" onClick={() => setForm({ mode: "add", student: null })}><Icon name="plus" />Add student</button>
      </div>

      <section className="directory-panel">
        <div className="directory-toolbar">
          <label className="search-box"><Icon name="search" /><span className="sr-only">Search students</span><input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search name or email" /></label>
          <select aria-label="Sort students" value={sort} onChange={(event) => setSort(event.target.value)}><option value="name">Sort: Name</option><option value="age">Sort: Age</option></select>
          <button className="icon-button" title="Refresh" aria-label="Refresh students" onClick={fetchStudents} disabled={loading}><Icon name="refresh" /></button>
          <div className="view-toggle" aria-label="View type"><button className={view === "table" ? "active" : ""} aria-label="Table view" onClick={() => setView("table")}><Icon name="table" /></button><button className={view === "cards" ? "active" : ""} aria-label="Card view" onClick={() => setView("cards")}><Icon name="cards" /></button></div>
        </div>

        {loading ? <SkeletonDirectory view={view} /> : filtered.length === 0 ? <div className="empty-state"><strong>{search ? "No matching students" : "No students found"}</strong><p>{search ? "Try a different name or email." : "Add a student to get started."}</p></div> : view === "table" ? (
          <div className="table-wrap"><table><thead><tr><th>Student</th><th>Email</th><th>Age</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{visible.map((student) => <tr key={student._id} onDoubleClick={() => setProfile(student)}><td><button className="student-cell" onClick={() => setProfile(student)}><Avatar student={student}/><strong>{student.name}</strong></button></td><td>{student.email}</td><td>{student.age}</td><td><div className="row-actions"><button className="icon-button" aria-label={`View ${student.name}`} onClick={() => setProfile(student)}><Icon name="eye" /></button><button className="icon-button" aria-label={`Edit ${student.name}`} onClick={() => setForm({ mode: "edit", student })}><Icon name="edit" /></button></div></td></tr>)}</tbody></table></div>
        ) : <div className="student-card-grid">{visible.map((student) => <article className="student-card" key={student._id}><Avatar student={student} large/><h3>{student.name}</h3><p>{student.email}</p><p>Age {student.age}</p><div className="card-actions"><button onClick={() => setProfile(student)}>View</button><button onClick={() => setForm({ mode: "edit", student })}>Edit</button></div></article>)}</div>}

        {!loading && filtered.length > 0 && <div className="pagination"><span>{(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)} of {filtered.length}</span><div><button disabled={safePage === 1} onClick={() => setPage(safePage - 1)}>Previous</button><button disabled={safePage === pageCount} onClick={() => setPage(safePage + 1)}>Next</button></div></div>}
      </section>

      {form && <StudentFormPanel key={`${form.mode}-${form.student?._id || "new"}`} form={form} saving={saving} saveStudent={saveStudent} onClose={() => setForm(null)} />}
      {profile && <StudentProfilePanel student={profile} onClose={() => setProfile(null)} onEdit={() => { setForm({ mode: "edit", student: profile }); setProfile(null); }} />}
    </div>
  );
}

function SkeletonDirectory({ view }) { return <div className={view === "cards" ? "student-card-grid" : "table-skeleton"}>{[1,2,3,4,5].map((item) => <div className="skeleton-row" key={item}><span className="skeleton avatar"/><span className="skeleton skeleton-line"/><span className="skeleton skeleton-line small"/></div>)}</div>; }
function ServerState({ error, onRetry }) { return <div className="server-state"><div className="server-icon">!</div><h1>Server not reachable</h1><p>{error}</p><button className="primary-button" onClick={onRetry}>Retry</button></div>; }
