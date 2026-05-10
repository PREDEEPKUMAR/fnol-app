import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api",
});

export interface Claim {
  id: number;
  policy_number: string;
  claimant_name: string;
  contact_email: string;
  contact_phone: string;
  date_of_loss: string;
  loss_type: string;
  description: string;
  location: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface ClaimCreate {
  policy_number: string;
  claimant_name: string;
  contact_email: string;
  contact_phone: string;
  date_of_loss: string;
  loss_type: string;
  description: string;
  location: string;
}

export interface DashboardStats {
  total_claims: number;
  submitted: number;
  under_review: number;
  approved: number;
  denied: number;
  closed: number;
}

export const getClaims = (status?: string) =>
  api.get<{ claims: Claim[]; total: number }>("/claims", {
    params: status ? { status } : {},
  });

export const getClaim = (id: number) => api.get<Claim>(`/claims/${id}`);

export const createClaim = (data: ClaimCreate) =>
  api.post<Claim>("/claims", data);

export const updateClaimStatus = (id: number, status: string) =>
  api.patch<Claim>(`/claims/${id}`, { status });

export const deleteClaim = (id: number) => api.delete(`/claims/${id}`);

export const getDashboardStats = () =>
  api.get<DashboardStats>("/dashboard/stats");

export default api;
