import { request } from "./complaint.service.js";

export const getDashboard = () => request("/dashboard");
