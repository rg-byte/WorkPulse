import http from "./http";

export const getDepartments = () => http.get("/departments");
export const createDepartment = (data) => http.post("/departments", data);
export const updateDepartment = (id, data) => http.put(`/departments/${id}`, data);
export const deleteDepartment = (id) => http.delete(`/departments/${id}`);