import { Icon } from "./Icon";

export default function StudentProfilePanel({ student, onClose, onEdit }) {
  const initials = (student.name || "?").trim().split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="drawer-layer" role="presentation">
      <button className="drawer-backdrop" aria-label="Close profile" onClick={onClose} />
      <aside className="drawer profile-drawer" role="dialog" aria-modal="true" aria-labelledby="profile-title">
        <div className="drawer-header"><div><p>Student profile</p><h2 id="profile-title">Details</h2></div><button className="icon-button" aria-label="Close" onClick={onClose}><Icon name="close" /></button></div>
        <div className="profile-hero">
          {student.imageUrl ? <img className="profile-photo" src={student.imageUrl} alt={`${student.name} profile`} /> : <span className="profile-photo profile-initials">{initials}</span>}
          <h2>{student.name}</h2><p>Student</p>
        </div>
        <dl className="profile-details">
          <div><dt>Email</dt><dd>{student.email}</dd></div>
          <div><dt>Age</dt><dd>{student.age}</dd></div>
          <div><dt>Role</dt><dd>{student.role}</dd></div>
          {student.createdAt && <div><dt>Added</dt><dd>{new Date(student.createdAt).toLocaleDateString()}</dd></div>}
        </dl>
        <div className="drawer-actions"><button type="button" className="secondary-button" onClick={onClose}>Close</button><button type="button" className="primary-button" onClick={onEdit}><Icon name="edit" />Edit student</button></div>
      </aside>
    </div>
  );
}
