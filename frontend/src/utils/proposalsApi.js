import api from './api';

export async function fetchProposals(filters = {}) {
  const params = {};
  if (filters.country) params.country = filters.country;
  if (filters.category) params.category = filters.category;
  if (filters.search) params.search = filters.search;
  if (filters.minBudget) params.min_budget = filters.minBudget;
  if (filters.maxBudget) params.max_budget = filters.maxBudget;
  if (filters.startAfter) params.start_after = filters.startAfter;
  if (filters.startBefore) params.start_before = filters.startBefore;

  const { data } = await api.get('/proposals', { params });
  return data;
}

export async function fetchProposal(id) {
  const { data } = await api.get(`/proposals/${id}`);
  return data;
}

export async function createProposal(payload) {
  const { data } = await api.post('/proposals', payload);
  return data;
}

export async function updateProposal(id, payload) {
  const { data } = await api.put(`/proposals/${id}`, payload);
  return data;
}

export async function deleteProposal(id) {
  await api.delete(`/proposals/${id}`);
}