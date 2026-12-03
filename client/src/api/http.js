import axios from "axios";

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5004/api",
});

export const parseError = (err) => {
  const data = err.response?.data;
  const messages = [];
  const fields = {};

  if (Array.isArray(data?.errors)) {
    data.errors.forEach((e) => {
      if (typeof e === "string") {
        messages.push(e);
      } else {
        messages.push(e.message);
        if (e.field) fields[e.field] = e.message;
      }
    });
  } else if (data?.message) {
    messages.push(data.message);
    const dup = /^(\w+) already exists$/.exec(data.message);
    if (dup) fields[dup[1]] = data.message;
  } else if (err.response) {
    messages.push("Something went wrong. Please try again.");
  } else {
    messages.push("Cannot reach the server. Check that the backend is running.");
  }

  return { messages, fields };
};

export default http;