import http from "./http";

export const getSummary = () => http.get("/reports/summary");
export const getByDepartment = () => http.get("/reports/by-department");
export const getRecentJoiners = (days = 30) => http.get("/reports/recent-joiners", { params: { days } });

export const downloadEmployeesCsv = async () => {
  const res = await http.get("/reports/export", { responseType: "blob" });
  const url = URL.createObjectURL(res.data);
  const link = document.createElement("a");
  link.href = url;
  link.download = "workpulse-employees.csv";
  link.click();
  URL.revokeObjectURL(url);
};