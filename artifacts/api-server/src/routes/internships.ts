import { Router, type IRouter } from "express";
import { db, internshipsTable } from "@workspace/db";
import { eq, ilike, and, type SQL } from "drizzle-orm";
import {
  ListInternshipsQueryParams,
  CreateInternshipBody,
  UpdateInternshipBody,
  GetInternshipParams,
  UpdateInternshipParams,
  DeleteInternshipParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/internships", async (req, res): Promise<void> => {
  const params = ListInternshipsQueryParams.safeParse(req.query);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const { country, field, duration, search, featured } = params.data;
  const conditions: SQL[] = [];

  if (country) conditions.push(ilike(internshipsTable.country, `%${country}%`));
  if (field) conditions.push(ilike(internshipsTable.field, `%${field}%`));
  if (duration) conditions.push(ilike(internshipsTable.duration, `%${duration}%`));
  if (search) conditions.push(ilike(internshipsTable.title, `%${search}%`));
  if (featured !== undefined) conditions.push(eq(internshipsTable.featured, featured));

  const rows = await db
    .select()
    .from(internshipsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(internshipsTable.createdAt);

  res.json(rows.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.post("/internships", async (req, res): Promise<void> => {
  const parsed = CreateInternshipBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [row] = await db.insert(internshipsTable).values(parsed.data).returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.get("/internships/:id", async (req, res): Promise<void> => {
  const params = GetInternshipParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [row] = await db.select().from(internshipsTable).where(eq(internshipsTable.id, params.data.id));
  if (!row) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.patch("/internships/:id", async (req, res): Promise<void> => {
  const params = UpdateInternshipParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateInternshipBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [row] = await db
    .update(internshipsTable)
    .set(parsed.data)
    .where(eq(internshipsTable.id, params.data.id))
    .returning();

  if (!row) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.delete("/internships/:id", async (req, res): Promise<void> => {
  const params = DeleteInternshipParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  await db.delete(internshipsTable).where(eq(internshipsTable.id, params.data.id));
  res.sendStatus(204);
});

export default router;
