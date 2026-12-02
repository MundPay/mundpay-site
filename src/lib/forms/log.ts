import "server-only";

const levels = { trace: 10, debug: 20, info: 30, warn: 40, error: 50, fatal: 60, silent: Infinity } as const;

export function logFormEvent(level: "info" | "warn" | "error", message: string, details?: Record<string, unknown>) {
  const configured = process.env.LOG_LEVEL?.trim().toLowerCase();
  const minimum = configured && Object.hasOwn(levels, configured)
    ? levels[configured as keyof typeof levels]
    : levels.info;

  if (levels[level] < minimum) return;
  if (details) console[level](message, details);
  else console[level](message);
}
