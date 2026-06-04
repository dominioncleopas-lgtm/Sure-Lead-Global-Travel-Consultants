import { Router, type IRouter } from "express";
import { db, scholarshipsTable } from "@workspace/db";
import { eq, ilike, and, type SQL } from "drizzle-orm";
import {
  ListScholarshipsQueryParams,
  CreateScholarshipBody,
  UpdateScholarshipBody,
  GetScholarshipParams,
  UpdateScholarshipParams,
  DeleteScholarshipParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/scholarships", async (req, res): Promise<void> => {
  const params = ListScholarshipsQueryParams.safeParse(req.query);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const { country, degreeLevel, fundingType, search, featured } = params.data;
  const conditions: SQL[] = [];

  if (country) conditions.push(ilike(scholarshipsTable.country, `%${country}%`));
  if (degreeLevel) conditions.push(ilike(scholarshipsTable.degreeLevel, `%${degreeLevel}%`));
  if (fundingType) conditions.push(ilike(scholarshipsTable.fundingType, `%${fundingType}%`));
  if (search) conditions.push(ilike(scholarshipsTable.title, `%${search}%`));
  if (featured !== undefined) conditions.push(eq(scholarshipsTable.featured, featured));

  const rows = await db
    .select()
    .from(scholarshipsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(scholarshipsTable.createdAt);

  res.json(rows.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.post("/scholarships", async (req, res): Promise<void> => {
  const parsed = CreateScholarshipBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [row] = await db.insert(scholarshipsTable).values(parsed.data).returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.get("/scholarships/:id", async (req, res): Promise<void> => {
  const params = GetScholarshipParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [row] = await db.select().from(scholarshipsTable).where(eq(scholarshipsTable.id, params.data.id));
  if (!row) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.patch("/scholarships/:id", async (req, res): Promise<void> => {
  const params = UpdateScholarshipParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateScholarshipBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [row] = await db
    .update(scholarshipsTable)
    .set(parsed.data)
    .where(eq(scholarshipsTable.id, params.data.id))
    .returning();

  if (!row) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.delete("/scholarships/:id", async (req, res): Promise<void> => {
  const params = DeleteScholarshipParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  await db.delete(scholarshipsTable).where(eq(scholarshipsTable.id, params.data.id));
  res.sendStatus(204);
});

export default router;
