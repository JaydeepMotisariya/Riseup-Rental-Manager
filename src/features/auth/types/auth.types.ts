export interface AuthUser {
  id: string;
  email: string;
  name: string | null;
  role: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: Date;
}

export interface LoginResponse {
  user: AuthUser;
  tokens: AuthTokens;
}
