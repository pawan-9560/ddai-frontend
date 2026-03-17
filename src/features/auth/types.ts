export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  id: number;
  email: string;
  role: string;
  access_token: string;
  refresh_token: string;
}

export interface User {
  id: number;
  email: string;
  role: string;
}
