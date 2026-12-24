import { useState } from "react";
import ComplaintForm from "../components/ComplaintForm.jsx";
import { createComplaint } from "../services/complaint.service.js";

export default function SubmitComplaint() {
  const [message, setMessage] = useState({ text: "", type: "" });

  async function handleSubmit(data) {
    try {
      await createComplaint(data);
      setMessage({ text: "Complaint submitted.", type: "success" });
      return true;
    } catch (e) {
      setMessage({ text: e.message, type: "error" });
      return false;
    }
  }

  return (
    <>
      <h1>Submit a complaint</h1>
      {message.text && <p className={message.type}>{message.text}</p>}
      <ComplaintForm onSubmit={handleSubmit} />
    </>
  );
}
