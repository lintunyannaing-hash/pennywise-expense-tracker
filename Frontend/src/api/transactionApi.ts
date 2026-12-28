import axios from "axios";

// ---- API response shape (matches Mongoose doc, lean) ----
export interface ApiTransaction {
    _id: string;
    title: string;
    amount: number;
    type: "income" | "expense";
    category: string;
    date: string;       // ISO string from Mongo
    method: string;     // backend enum: "cash" | "card" | "bank transfer" | "mobile wallet"
    note?: string;
    createdAt?: string;
    updatedAt?: string;
}

// ---- Payload for create/update (what the controller accepts) ----
export interface TransactionPayload {
    title: string;
    amount: number;
    type: "income" | "expense";
    category: string;
    date: string;       // "YYYY-MM-DD" — Mongoose parses to Date
    method: "cash" | "card" | "bank transfer" | "mobile wallet";
    note?: string;
}

const API_BASE_URL =
    import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

const api = axios.create({ baseURL: API_BASE_URL, timeout: 10000 });

// ---- GET all ----
export async function fetchTransactions(): Promise<ApiTransaction[]> {
    const { data } = await api.get<ApiTransaction[]>("/transaction");
    return data;
}

// ---- POST create ----
export async function createTransactionApi(
    payload: TransactionPayload
): Promise<ApiTransaction> {
    const { data } = await api.post<ApiTransaction>("/transaction", payload);
    return data;
}

// ---- PUT update ----
export async function updateTransactionApi(
    id: string,
    payload: Partial<TransactionPayload>
): Promise<ApiTransaction> {
    const { data } = await api.put<ApiTransaction>(`/transaction/${id}`, payload);
    return data;
}

// ---- DELETE ----
export async function deleteTransactionApi(id: string): Promise<void> {
    await api.delete(`/transaction/${id}`);
}

// ---- Method mapping (frontend label ↔ backend enum) ----
const UI_TO_BACKEND_METHOD: Record<string, TransactionPayload["method"]> = {
    "KBZPay": "mobile wallet",
    "WavePay": "mobile wallet",
    "Cash": "cash",
    "Bank Transfer": "bank transfer",
    "Card": "card",
};

const BACKEND_TO_UI_METHOD: Record<string, string> = {
    "mobile wallet": "KBZPay", // default display label
    "cash": "Cash",
    "bank transfer": "Bank Transfer",
    "card": "Card",
};

export const toBackendMethod = (
    uiMethod: string
): TransactionPayload["method"] =>
    UI_TO_BACKEND_METHOD[uiMethod] ?? "mobile wallet";

export const toUiMethod = (backendMethod: string): string =>
    BACKEND_TO_UI_METHOD[backendMethod] ?? backendMethod;

export { api };