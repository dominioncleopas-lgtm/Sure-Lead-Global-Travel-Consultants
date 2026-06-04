import { Router, type IRouter } from "express";
import { db, consultationsTable } from "@workspace/db";
import { eq, and, ilike, type SQL } from "drizzle-orm";
import {
  ListConsultationsQueryParams,
  CreateConsultationBody,
  UpdateConsultationBody,
  UpdateConsultationParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

const serialize = (r: typeof consultationsTable.$inferSelect) => ({
  ...r,
  createdAt: r.createdAt.toISOString(),
});

router.get("/consultations", async (req, res): Promise<void> => {
  const params = ListConsultationsQueryParams.safeParse(req.query);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const { status } = params.data;
  const conditions: SQL[] = [];
  if (status) conditions.push(ilike(consultationsTable.status, `%${status}%`));

  const rows = await db
    .select()
    .from(consultationsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(consultationsTable.createdAt);

  res.json(rows.map(serialize));
});

router.post("/consultations", async (req, res): Promise<void> => {
  const parsed = CreateConsultationBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [row] = await db.insert(consultationsTable).values(parsed.data).returning();
  res.status(201).json(serialize(row));
});

router.patch("/consultations/:id", async (req, res): Promise<void> => {
  const params = UpdateConsultationParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateConsultationBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [row] = await db
    .update(consultationsTable)
    .set(parsed.data)
    .where(eq(consultationsTable.id, params.data.id))
    .returning();

  if (!row) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(serialize(row));
});

export default router;
