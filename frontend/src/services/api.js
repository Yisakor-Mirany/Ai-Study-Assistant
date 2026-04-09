import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

// Intercept errors and normalise the message
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err.response?.data?.detail ||
      err.response?.data?.message ||
      err.message ||
      "An unexpected error occurred.";
    return Promise.reject(new Error(message));
  }
);

export const summarizeNotes = (notes) =>
  api.post("/summarize", { notes }).then((r) => r.data);

export const generateFlashcards = (notes) =>
  api.post("/flashcards", { notes }).then((r) => r.data);

export const askQuestion = (notes, question) =>
  api.post("/ask", { notes, question }).then((r) => r.data);

export const uploadNotesFile = (file) => {
  const form = new FormData();
  form.append("file", file);
  return api
    .post("/upload-notes", form, { headers: { "Content-Type": "multipart/form-data" } })
    .then((r) => r.data);
};

export const createSession = (payload) =>
  api.post("/sessions", payload).then((r) => r.data);

export const getSessions = () =>
  api.get("/sessions").then((r) => r.data);

export const getSession = (id) =>
  api.get(`/sessions/${id}`).then((r) => r.data);
