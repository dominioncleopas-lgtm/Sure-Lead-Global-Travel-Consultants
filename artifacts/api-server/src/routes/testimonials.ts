import { Router, type IRouter } from "express";
import { db, testimonialsTable } from "@workspace/db";
import { eq, and, type SQL } from "drizzle-orm";
import {
  ListTestimonialsQueryParams,
  CreateTestimonialBody,
  UpdateTestimonialBody,
  UpdateTestimonialParams,
  DeleteTestimonialParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

const serialize = (r: typeof testimonialsTable.$inferSelect) => ({
  ...r,
  createdAt: r.createdAt.toISOString(),
});

router.get("/testimonials", async (req, res): Promise<void> => {
  const params = ListTestimonialsQueryParams.safeParse(req.query);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const { featured } = params.data;
  const conditions: SQL[] = [];

  if (featured !== undefined) conditions.push(eq(testimonialsTable.featured, featured));

  const rows = await db
    .select()
    .from(testimonialsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(testimonialsTable.createdAt);

  res.json(rows.map(serialize));
});

router.post("/testimonials", async (req, res): Promise<void> => {
  const parsed = CreateTestimonialBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [row] = await db.insert(testimonialsTable).values(parsed.data).returning();
  res.status(201).json(serialize(row));
});

router.patch("/testimonials/:id", async (req, res): Promise<void> => {
  const params = UpdateTestimonialParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateTestimonialBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [row] = await db
    .update(testimonialsTable)
    .set(parsed.data)
    .where(eq(testimonialsTable.id, params.data.id))
    .returning();

  if (!row) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(serialize(row));
});

router.delete("/testimonials/:id", async (req, res): Promise<void> => {
  const params = DeleteTestimonialParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  await db.delete(testimonialsTable).where(eq(testimonialsTable.id, params.data.id));
  res.sendStatus(204);
});

export default router;
