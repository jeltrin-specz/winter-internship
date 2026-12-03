export default function Dashboard({ students, loading, error, fetchStudents, onStudents }) {
  const ages = students.map((student) => Number(student.age)).filter(Number.isFinite);
  const averageAge = ages.length ? (ages.reduce((sum, age) => sum +  age, 0) / ages.length).toFixed(1) : "—";
  const withPhotos = students.filter((student) => student.imageUrl).length;
  const latest = [...students]
    .filter((student) => student.createdAt)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const cards = [
    ["Total students", loading ? "—" : String(students.length)],
    ["Average age", loading ? "—" : averageAge],
    ["With photos", loading ? "—" : String(withPhotos)],
    ["Without photos", loading ? "—" : String(students.length - withPhotos)],
  ];

  if (error) return <ServerState error={error} onRetry={fetchStudents} />;

  return (
    <div>
      <div className="page-heading"><div><p>Overview</p><h1>Student dashboard</h1></div><button className="primary-button" onClick={onStudents}>View students</button></div>
      <section className="metric-grid" aria-label="Student statistics">
        {cards.map(([label, value]) => <article className="metric-card" key={label}><span>{label}</span><strong>{value}</strong></article>)}
      </section>
      <section className="panel">
        <div className="panel-heading"><div><p>Recent</p><h2>Latest records</h2></div></div>
        {loading ? <SkeletonRows /> : latest.length ? <div className="latest-list">{latest.map((student) => <StudentRow key={student._id} student={student} />)}</div> : <div className="empty-state"><strong>No recent records</strong><p>Records with timestamps will appear here.</p></div>}
      </section>
    </div>
  );
}

function StudentRow({ student }) {
  return <div className="latest-row"><Avatar student={student} /><div><strong>{student.name}</strong><span>{student.email}</span></div><time>{new Date(student.createdAt).toLocaleDateString()}</time></div>;
}

function Avatar({ student, large = false }) {
  const initials = (student.name || "?").trim().split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
  return student.imageUrl ? <img className={large ? "avatar avatar-large" : "avatar"} src={student.imageUrl} alt={`${student.name} profile`} /> : <span className={large ? "avatar avatar-large avatar-placeholder" : "avatar avatar-placeholder"}>{initials}</span>;
}

function SkeletonRows() { return <div className="skeleton-list">{[1,2,3].map((item) => <div className="skeleton-row" key={item}><span className="skeleton avatar"/><span className="skeleton skeleton-line"/><span className="skeleton skeleton-line small"/></div>)}</div>; }

function ServerState({ error, onRetry }) { return <div className="server-state"><div className="server-icon">!</div><h1>Server not reachable</h1><p>{error}</p><button className="primary-button" onClick={onRetry}>Retry</button></div>; }
