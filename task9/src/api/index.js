import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:5000" });

export const fetchDoctors = () => api.get("/doctors");
export const saveDraft = (data) => api.post("/drafts", data);
export const deleteDraft = (id) => api.delete(`/drafts/${id}`);
export const publishAppointment = (data) => api.post("/appointments", data);
export const getAppointmentStatus = (id) =>
  api.get(`/appointments/${id}/status`);
export const updateNotes = (id, notes) =>
  api.patch(`/appointments/${id}`, { notes });
export const deleteAppointment = (id) => api.delete(`/appointments/${id}`);
