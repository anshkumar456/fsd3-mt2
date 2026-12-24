const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function request(path, method = "GET", body) {
  const res = await fetch(API + path, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}

export const getComplaints = (filters = {}) => request(`/complaints?${new URLSearchParams(filters)}`);
export const getComplaint = (id) => request(`/complaints/${id}`);
export const createComplaint = (data) => request("/complaints", "POST", data);
export const updateComplaint = (id, data) => request(`/complaints/${id}`, "PUT", data);
export const deleteComplaint = (id) => request(`/complaints/${id}`, "DELETE");
