import { authServiceURL } from "@/utils";
import { formatErrorMessage } from "@/utils/formatErrorMessage";
const login = async (formData: LoginData): Promise<SuccessRes> => {
  const res = await fetch(`${authServiceURL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(formData),
  });
  if (!res.ok) {
    const data = await res.json(); // <--- qui
    throw new Error(
      formatErrorMessage(data.message) ||
        `Login failed with status ${res.status}`
    );
  }
  const data = (await res.json()) as SuccessRes;

  return data;
};

const me = async () => {
  const res = await fetch(`${authServiceURL}/me`, {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) throw new Error("Something went wrong!");

  const data = await res.json();
  return data; // Returns user profile
};

const logout = async () => {
  const res = await fetch(`${authServiceURL}/logout`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!res.ok) throw new Error("Something went wrong!");

  const data = await res.json();
  return data;
};

const register = async (formData: RegisterData): Promise<SuccessRes> => {
  const res = await fetch(`${authServiceURL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(formData),
  });

  if (!res.ok) throw new Error("Something went wrong!");

  const data = await res.json();
  return data;
};

export { login, me, logout, register };
