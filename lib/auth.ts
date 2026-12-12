import { apiRequest } from "@/lib/api";

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  role: string;
  patientId: string | null;
};

type AuthResponse = {
  success: boolean;
  data: { user: AuthUser };
};

export async function signIn(email: string, password: string): Promise<AuthUser> {
  const response = await apiRequest<AuthResponse>("/auth/login", {
    method: "POST",
    body: { email, password },
  });
  return response.data.user;
}

export async function registerPatientAccount(input: {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}): Promise<AuthUser> {
  const response = await apiRequest<AuthResponse>("/auth/register", {
    method: "POST",
    body: input,
  });
  return response.data.user;
}

export async function requestPasswordReset(email: string): Promise<string> {
  const response = await apiRequest<{ success: boolean; message: string }>("/auth/password-reset/request", {
    method: "POST",
    body: { email },
  });
  return response.message;
}

export async function confirmPasswordReset(token: string, password: string): Promise<string> {
  const response = await apiRequest<{ success: boolean; message: string }>("/auth/password-reset/confirm", {
    method: "POST",
    body: { token, password },
  });
  return response.message;
}

export async function signOut(): Promise<void> {
  await apiRequest<{ success: boolean }>("/auth/logout", { method: "POST" });
}