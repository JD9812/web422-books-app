import { jwtDecode } from "jwt-decode";

const TOKEN_KEY = "access_token";

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function getToken() {
  if (typeof window === "undefined") return null;

  return localStorage.getItem(TOKEN_KEY);
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function readToken() {
  const token = getToken();

  if (!token) return null;

  try {
    return jwtDecode(token);
  } catch {
    return null;
  }
}

export function isAuthenticated() {
  return Boolean(readToken());
}

async function sendCredentials(route, credentials) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${route}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  const data = await response.json();

  if (response.status !== 200) {
    throw new Error(data.message || "The request failed.");
  }

  return data;
}

export async function authenticateUser(user, password) {
  const data = await sendCredentials("/login", {
    userName: user,
    password,
  });

  setToken(data.token);
  return true;
}

export async function registerUser(user, password, password2) {
  await sendCredentials("/register", {
    userName: user,
    password,
    password2,
  });

  return true;
}
