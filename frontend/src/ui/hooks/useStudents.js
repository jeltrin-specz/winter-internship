import { useCallback, useEffect, useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/users";

function getErrorMessage(error, fallback) {
  return error.response?.data?.message
    || error.response?.data?.error
    || error.message
    || fallback;
}

export default function useStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(API_URL);
      const result = response.data;
      const records = Array.isArray(result) ? result : result.data || result.users || [];
      setStudents(records.filter((student) => student.role === "student"));
      return true;
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Failed to reach the server."));
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(fetchStudents);
  }, [fetchStudents]);

  const saveStudent = useCallback(async (values, student, imageFile) => {
    setSaving(true);
    setError("");

    const payload = new FormData();
    payload.append("name", values.name.trim());
    payload.append("email", values.email.trim());
    payload.append("age", values.age);
    if (!student) payload.append("role", "student");
    if (imageFile) payload.append("image", imageFile);

    try {
      if (student) {
        await axios.put(`${API_URL}/${student._id}`, payload);
      } else {
        await axios.post(API_URL, payload);
      }
      await fetchStudents();
      return { success: true };
    } catch (requestError) {
      const message = getErrorMessage(requestError, "Failed to save student.");
      setError(message);
      return { success: false, message };
    } finally {
      setSaving(false);
    }
  }, [fetchStudents]);

  return { students, loading, saving, error, fetchStudents, saveStudent };
}
