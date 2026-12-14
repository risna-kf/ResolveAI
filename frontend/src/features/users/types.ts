export type UserRole = "employee" | "support" | "admin";

export interface DirectoryUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
}
