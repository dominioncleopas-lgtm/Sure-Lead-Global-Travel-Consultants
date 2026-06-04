import { Router, type IRouter } from "express";
import { db, universitiesTable } from "@workspace/db";
import { eq, ilike, and, type SQL } from "drizzle-orm";
import {
  ListUniversitiesQueryParams,
  CreateUniversityBody,
  UpdateUniversityBody,
  GetUniversityParams,
  UpdateUniversityParams,
  DeleteUniversityParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/universities", async (req, res): Promise<void> => {
  const params = ListUniversitiesQueryParams.safeParse(req.query);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const { country, degreeType, search, featured } = params.data;
  const conditions: SQL[] = [];

  if (country) conditions.push(ilike(universitiesTable.country, `%${country}%`));
  if (degreeType) conditions.push(ilike(universitiesTable.degreeType, `%${degreeType}%`));
  if (search) conditions.push(ilike(universitiesTable.name, `%${search}%`));
  if (featured !== undefined) conditions.push(eq(universitiesTable.featured, featured));

  const rows = await db
    .select()
    .from(universitiesTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(universitiesTable.createdAt);

  res.json(rows.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.post("/universities", async (req, res): Promise<void> => {
  const parsed = CreateUniversityBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [row] = await db.insert(universitiesTable).values(parsed.data).returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.get("/universities/:id", async (req, res): Promise<void> => {
  const params = GetUniversityParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [row] = await db.select().from(universitiesTable).where(eq(universitiesTable.id, params.data.id));
  if (!row) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.patch("/universities/:id", async (req, res): Promise<void> => {
  const params = UpdateUniversityParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateUniversityBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [row] = await db
    .update(universitiesTable)
    .set(parsed.data)
    .where(eq(universitiesTable.id, params.data.id))
    .returning();

  if (!row) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.delete("/universities/:id", async (req, res): Promise<void> => {
  const params = DeleteUniversityParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  await db.delete(universitiesTable).where(eq(universitiesTable.id, params.data.id));
  res.sendStatus(204);
});

export default router;
