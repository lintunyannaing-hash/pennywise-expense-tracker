import axios from "axios";

// ---- API shape ----
export interface ApiBudget {
    _id: string;
    title: string;
    spent: number;
    limit: number;
    date: string; // ISO
    note?: string;
    createdAt?: string;
    updatedAt?: string;
}

// ---- Payload ----
export interface BudgetPayload {
    title: string;
    limit: number;
    date: string; // "YYYY-MM-DD"
    note?: string;
}

const API_BASE_URL =
    import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

const api = axios.create({ baseURL: API_BASE_URL, timeout: 10000 });

export async function fetchBudgets(): Promise<ApiBudget[]> {
    const { data } = await api.get<ApiBudget[]>("/budget");
    return data;
}

export async function createBudgetApi(payload: BudgetPayload): Promise<ApiBudget> {
    const { data } = await api.post<ApiBudget>("/budget", payload);
    return data;
}

export async function updateBudgetApi(
    id: string,
    payload: Partial<BudgetPayload>
): Promise<ApiBudget> {
    const { data } = await api.put<ApiBudget>(`/budget/${id}`, payload);
    return data;
}

export async function deleteBudgetApi(id: string): Promise<void> {
    await api.delete(`/budget/${id}`);
}