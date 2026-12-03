import validator from "validator";

const str = (v) => (typeof v === "string" ? v.trim() : "");
const isBlank = (v) => v === undefined || v === null || v === "";

export const validateDepartment = (data = {}) => {
  const errors = [];
  if (!validator.isLength(str(data.name), { min: 2, max: 50 })) {
    errors.push({ field: "name", message: "Department name is required (2-50 characters)" });
  }
  if (!isBlank(data.description) && typeof data.description !== "string") {
    errors.push({ field: "description", message: "Description must be text" });
  }
  return { errors, hasError: errors.length > 0 };
};

export const validateEmployee = (data = {}) => {
  const { employeeId, fullname, email, phone, department, designation, salary, joiningDate, status } = data;
  const errors = [];

  if (!/^[0-9A-Za-z-]{3,20}$/.test(str(employeeId))) {
    errors.push({ field: "employeeId", message: "Employee ID is required (3-20 letters, numbers or hyphens)" });
  }
  if (!validator.isLength(str(fullname), { min: 3, max: 50 })) {
    errors.push({ field: "fullname", message: "Full name must be 3-50 characters" });
  }
  if (!validator.isEmail(str(email))) {
    errors.push({ field: "email", message: "Invalid email" });
  }
  if (str(phone) && !validator.isMobilePhone(str(phone), "en-IN")) {
    errors.push({ field: "phone", message: "Invalid phone number" });
  }
  if (!/^[a-f\d]{24}$/i.test(str(department))) {
    errors.push({ field: "department", message: "A valid department is required" });
  }
  if (!validator.isLength(str(designation), { min: 2, max: 50 })) {
    errors.push({ field: "designation", message: "Designation is required (2-50 characters)" });
  }
  if (isBlank(salary) || Number.isNaN(Number(salary)) || Number(salary) < 0) {
    errors.push({ field: "salary", message: "Salary must be a number of 0 or more" });
  }
  if (!validator.isISO8601(str(joiningDate))) {
    errors.push({ field: "joiningDate", message: "Joining date must be a valid date (YYYY-MM-DD)" });
  }
  if (!isBlank(status) && !["active", "inactive"].includes(status)) {
    errors.push({ field: "status", message: 'Status must be "active" or "inactive"' });
  }

  return { errors, hasError: errors.length > 0 };
};