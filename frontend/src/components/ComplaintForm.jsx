import { useState } from "react";

export const CATEGORIES = ["Classroom", "Laboratory", "Library", "Washroom", "Electricity", "Internet", "Other"];
const EMPTY = { studentName: "", rollNumber: "", email: "", category: "", location: "", description: "" };
const INPUTS = [["studentName", "Student name"], ["rollNumber", "Roll number"], ["email", "Email", "email"], ["location", "Location"]];

export default function ComplaintForm({ onSubmit }) {
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    if (await onSubmit(form)) setForm(EMPTY);
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="card">
      {INPUTS.map(([name, label, type = "text"]) => (
        <label key={name}>{label}
          <input name={name} type={type} value={form[name]} onChange={change} required />
        </label>
      ))}
      <label>Category
        <select name="category" value={form.category} onChange={change} required>
          <option value="">Choose a category</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>Description (at least 10 characters)
        <textarea name="description" rows="4" minLength="10" value={form.description} onChange={change} required />
      </label>
      <button disabled={busy}>{busy ? "Submitting..." : "Submit complaint"}</button>
    </form>
  );
}
