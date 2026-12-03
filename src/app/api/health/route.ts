import { ensureAssignmentStorage } from "@/lib/leads/assignment-state";
import { getAssignmentStatePath } from "@/lib/leads/config";

export const runtime = "nodejs";

export async function GET() {
  const headers = { "Cache-Control": "no-store" };
  try {
    await ensureAssignmentStorage(getAssignmentStatePath());
    return Response.json({ status: "ok", checks: { assignmentStorage: "ok" } }, { headers });
  } catch {
    return Response.json({ status: "erro", checks: { assignmentStorage: "erro" } }, { headers, status: 503 });
  }
}
