import { Router, type IRouter } from "express";
import { db, leadsTable } from "@workspace/db";
import { CreateLeadBody } from "@workspace/api-zod";

const router: IRouter = Router();

const serialize = (r: typeof leadsTable.$inferSelect) => ({
  ...r,
  createdAt: r.createdAt.toISOString(),
});

router.get("/leads", async (_req, res): Promise<void> => {
  const rows = await db.select().from(leadsTable).orderBy(leadsTable.createdAt);
  res.json(rows.map(serialize));
});

router.post("/leads", async (req, res): Promise<void> => {
  const parsed = CreateLeadBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [row] = await db.insert(leadsTable).values(parsed.data).returning();
  res.status(201).json(serialize(row));
});

export default router;
