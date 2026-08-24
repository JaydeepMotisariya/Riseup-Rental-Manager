import pino from "pino";

const isDevelopment = process.env.NODE_ENV === "development";

export const logger = pino({
  level: process.env.LOG_LEVEL ?? "info",
  ...(isDevelopment
    ? {
        transport: {
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTime: "HH:MM:ss",
            ignore: "pid,hostname",
          },
        },
      }
    : {
        // Production: structured JSON logging
        redact: {
          paths: [
            "password",
            "token",
            "accessToken",
            "refreshToken",
            "authorization",
            "*.password",
            "*.token",
            "*.accessToken",
            "*.refreshToken",
          ],
          censor: "[REDACTED]",
        },
      }),
});

export type Logger = typeof logger;
