import axios from "axios";

const AUTH_TOKEN_KEY = "auth_token";
const AUTH_ROLE_KEY = "auth_role";
export const AUTH_STATE_CHANGE_EVENT = "auth-state-change";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function getRoleFromToken(token: string): string | null {
  const payloadPart = token.split(".")[1];
  if (!payloadPart) {
    return null;
  }

  try {
    const base64 = payloadPart.replace(/-/g, "+").replace(/_/g, "/");
    const payload: unknown = JSON.parse(
      atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "=")),
    );
    if (!isRecord(payload)) {
      return null;
    }

    const user = payload.user;
    const role =
      payload.role ?? (isRecord(user) ? user.role : undefined);
    return typeof role === "string" ? role : null;
  } catch {
    return null;
  }
}

export function getAuthRole() {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  if (!token) {
    return null;
  }

  const storedRole = localStorage.getItem(AUTH_ROLE_KEY);
  if (storedRole) {
    return storedRole;
  }

  return getRoleFromToken(token);
}

export function setAuthToken(token: string, role: string) {
  localStorage.setItem(AUTH_TOKEN_KEY, token);
  localStorage.setItem(AUTH_ROLE_KEY, role);
  window.dispatchEvent(new Event(AUTH_STATE_CHANGE_EVENT));
}

export function clearAuthToken() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(AUTH_ROLE_KEY);
  window.dispatchEvent(new Event(AUTH_STATE_CHANGE_EVENT));
}

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }
  return config;
});

export default api;
