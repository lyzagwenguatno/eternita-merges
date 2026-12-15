<<<<<<< HEAD
import { ApiError, apiRequest } from "../../lib/api-client";
=======
import { ApiError, apiRequest } from "../../api/client";
>>>>>>> d539e47b0ac76c8fccc9da4c1c063f19fda34247

export type UserRole = "owner" | "recipient";

export interface UserSettings {
  reminderTime: string;
  autoLockMinutes: number;
  darkMode: boolean;
}

export interface UserProfile {
  uid: string;
  role: UserRole;
  name: string;
  handle: string;
  ownerUid?: string;
  deceased?: boolean;
  deathReportState?: "none" | "pending" | "confirmed";
  settings?: UserSettings;
}

export interface RegisterOwnerInput {
  email: string;
  password: string;
  displayName: string;
}

export interface UpdateProfileInput {
  displayName?: string;
  reminderTime?: string;
  autoLockMinutes?: number;
}

export function registerOwner(
  input: RegisterOwnerInput
): Promise<UserProfile> {
  return apiRequest<UserProfile>("/auth/register-owner", {
    method: "POST",
    body: input,
  });
}

export function getCurrentProfile(idToken: string): Promise<UserProfile> {
  return apiRequest<UserProfile>("/auth/me", { idToken });
}

export function updateProfile(
  idToken: string,
  input: UpdateProfileInput,
): Promise<UserProfile> {
  return apiRequest<UserProfile>("/auth/me", {
    method: "PATCH",
    idToken,
    body: input,
  });
}

export function isProfileNotRegistered(error: unknown): boolean {
  return error instanceof ApiError && (
    error.status === 404 ||
    (error.status === 200 && error.message.toLowerCase().includes("register an alaala profile first"))
  );
}
