import "server-only";
import { logFormEvent } from "@/lib/forms/log";
import { randomUUID } from "node:crypto";
import { constants } from "node:fs";
import { access, mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { z } from "zod";
import { managerNames, type Manager } from "./lead-schema";

const stateSchema = z.strictObject({ nextManager: z.enum(managerNames) });

export async function ensureAssignmentStorage(statePath: string) {
  const directory = dirname(statePath);
  await mkdir(directory, { recursive: true });
  await access(directory, constants.R_OK | constants.W_OK | constants.X_OK);
}

export async function readNextManager(statePath: string): Promise<Manager> {
  let contents: string;
  try {
    contents = await readFile(statePath, "utf8");
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") return "alex";
    throw error;
  }

  try {
    const parsed = stateSchema.safeParse(JSON.parse(contents));
    if (parsed.success) return parsed.data.nextManager;
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
  }

  logFormEvent("warn", "[leads] Invalid assignment state, defaulting to Alex");
  return "alex";
}

export async function saveNextManager(statePath: string, nextManager: Manager) {
  const temporaryPath = statePath + "." + randomUUID() + ".tmp";
  try {
    await writeFile(temporaryPath, JSON.stringify({ nextManager }) + "\n", { encoding: "utf8", flag: "wx", mode: 0o600 });
    await rename(temporaryPath, statePath);
  } catch (error) {
    await unlink(temporaryPath).catch(() => undefined);
    throw error;
  }
}
