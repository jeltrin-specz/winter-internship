import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

export default function StudentFormPanel({ form, saving, saveStudent, onClose }) {
  const student = form.student;
  const [values, setValues] = useState({ name: student?.name || "", email: student?.email || "", age: student?.age ?? "" });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(student?.imageUrl || "");
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState("");
  const fileRef = useRef(null);

  useEffect(() => () => { if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview); }, [preview]);

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = "Name is required.";
    if (!values.email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter a valid email address.";
    if (!values.age) next.age = "Age is required.";
    else if (Number(values.age) < 1) next.age = "Age must be at least 1.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const change = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const chooseImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrors((current) => ({ ...current, image: "Choose an image file." }));
      event.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((current) => ({ ...current, image: "The image must be 5 MB or smaller." }));
      event.target.value = "";
      return;
    }
    setErrors((current) => ({ ...current, image: "" }));
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    const result = await saveStudent(values, student, imageFile);
    if (result.success) {
      setToast(student ? "Student updated successfully." : "Student added successfully.");
      window.setTimeout(onClose, 300);
    } else {
      const duplicate = /duplicate|E11000|email/i.test(result.message);
      setToast(duplicate ? "This email already exists. Use a unique email address." : result.message);
    }
  };

  return (
    <div className="drawer-layer" role="presentation">
      <button className="drawer-backdrop" aria-label="Close form" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="form-title">
        <div className="drawer-header"><div><p>{student ? "Update record" : "New record"}</p><h2 id="form-title">{student ? "Edit student" : "Add student"}</h2></div><button className="icon-button" aria-label="Close" onClick={onClose}><Icon name="close" /></button></div>
        {toast && <div className={`toast ${toast.toLowerCase().includes("already") || toast.toLowerCase().includes("failed") ? "error" : "success"}`} role="alert">{toast}</div>}
        <form className="student-form" onSubmit={submit} noValidate>
          <label>Full name<input name="name" value={values.name} onChange={change} placeholder="Enter full name" autoComplete="name" aria-invalid={Boolean(errors.name)} /><span className="field-error">{errors.name}</span></label>
          <label>Email address<input type="email" name="email" value={values.email} onChange={change} placeholder="student@example.com" autoComplete="email" aria-invalid={Boolean(errors.email)} /><span className="field-error">{errors.email}</span></label>
          <label>Age<input type="number" name="age" min="1" value={values.age} onChange={change} placeholder="Enter age" aria-invalid={Boolean(errors.age)} /><span className="field-error">{errors.age}</span></label>
          <label>Profile image<input ref={fileRef} type="file" accept="image/*" onChange={chooseImage} /><span className="field-hint">Optional · up to 5 MB</span><span className="field-error">{errors.image}</span></label>
          {preview && <div className="form-preview"><img src={preview} alt="Selected profile preview"/><span>{imageFile?.name || "Current profile image"}</span></div>}
          <div className="drawer-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="primary-button" disabled={saving}>{saving ? "Saving..." : student ? "Save changes" : "Add student"}</button></div>
        </form>
      </aside>
    </div>
  );
}
