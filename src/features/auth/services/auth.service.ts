import bcrypt from "bcryptjs";
import { prisma } from "@/server/database/prisma";
import { signAccessToken, signRefreshToken } from "@/server/auth/jwt";
import { userRepository } from "../repositories/user.repository";
import { UnauthorizedError, ConflictError } from "@/lib/errors/app-errors";
import type { LoginInput, RegisterInput } from "../schemas/auth.schema";
import type { AuthUser, AuthTokens, LoginResponse } from "../types/auth.types";

const SALT_ROUNDS = 12;

function toAuthUser(user: { id: string; email: string; name: string | null; role: string }): AuthUser {
  return { id: user.id, email: user.email, name: user.name, role: user.role };
}

async function createTokens(userId: string, email: string, role: string): Promise<AuthTokens> {
  const session = await prisma.session.create({
    data: { userId, expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) },
  });

  const [accessToken, refreshToken] = await Promise.all([
    signAccessToken({ userId, email, role }),
    signRefreshToken({ userId, sessionId: session.id }),
  ]);

  await prisma.session.update({
    where: { id: session.id },
    data: { refreshToken },
  });

  return {
    accessToken,
    refreshToken,
    expiresAt: session.expiresAt,
  };
}

export const authService = {
  async login(input: LoginInput, _ipAddress?: string): Promise<LoginResponse> {
    const user = await userRepository.findByEmail(input.email);
    if (!user) throw new UnauthorizedError("Invalid email or password");

    const passwordValid = await bcrypt.compare(input.password, user.passwordHash);
    if (!passwordValid) throw new UnauthorizedError("Invalid email or password");

    await userRepository.updateLastLogin(user.id);

    const tokens = await createTokens(user.id, user.email, user.role);

    return { user: toAuthUser(user), tokens };
  },

  async register(input: Omit<RegisterInput, "confirmPassword">): Promise<LoginResponse> {
    const existing = await userRepository.findByEmail(input.email);
    if (existing) throw new ConflictError("An account with this email already exists");

    const passwordHash = await bcrypt.hash(input.password, SALT_ROUNDS);
    const user = await userRepository.create({
      email: input.email,
      passwordHash,
      name: input.name,
    });

    const tokens = await createTokens(user.id, user.email, user.role);

    return { user: toAuthUser(user), tokens };
  },

  async logout(sessionId: string): Promise<void> {
    await prisma.session.deleteMany({ where: { id: sessionId } });
  },
};
