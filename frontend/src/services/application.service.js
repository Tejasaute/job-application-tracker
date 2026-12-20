import api from "../lib/axios";

export async function getStats() {
  const { data } = await api.get("/applications/stats");
  return data;
}

export async function getApplications({ search, status } = {}) {
  const params = {};
  if (search?.trim()) params.search = search.trim();
  if (status && status !== "all") params.status = status;

  const { data } = await api.get("/applications", { params });
  return data.applications;
}

export async function getApplicationById(id) {
  const { data } = await api.get(`/applications/${id}`);
  return data.application;
}

export async function createApplication(payload) {
  const { data } = await api.post("/applications", payload);
  return data.application;
}

export async function updateApplication(id, payload) {
  const { data } = await api.patch(`/applications/${id}`, payload);
  return data.application;
}

export async function deleteApplication(id) {
  const { data } = await api.delete(`/applications/${id}`);
  return data;
}
