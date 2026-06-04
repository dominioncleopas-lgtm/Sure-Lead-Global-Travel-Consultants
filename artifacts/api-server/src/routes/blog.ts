import { Router, type IRouter } from "express";
import { db, blogPostsTable } from "@workspace/db";
import { eq, ilike, and, type SQL } from "drizzle-orm";
import {
  ListBlogPostsQueryParams,
  CreateBlogPostBody,
  UpdateBlogPostBody,
  GetBlogPostParams,
  UpdateBlogPostParams,
  DeleteBlogPostParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

const serializePost = (r: typeof blogPostsTable.$inferSelect) => ({
  ...r,
  publishedAt: r.publishedAt?.toISOString() ?? null,
  createdAt: r.createdAt.toISOString(),
});

router.get("/blog", async (req, res): Promise<void> => {
  const params = ListBlogPostsQueryParams.safeParse(req.query);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const { category, search, featured } = params.data;
  const conditions: SQL[] = [];

  if (category) conditions.push(ilike(blogPostsTable.category, `%${category}%`));
  if (search) conditions.push(ilike(blogPostsTable.title, `%${search}%`));
  if (featured !== undefined) conditions.push(eq(blogPostsTable.featured, featured));

  const rows = await db
    .select()
    .from(blogPostsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(blogPostsTable.createdAt);

  res.json(rows.map(serializePost));
});

router.post("/blog", async (req, res): Promise<void> => {
  const parsed = CreateBlogPostBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const insertData = {
    ...parsed.data,
    publishedAt: parsed.data.publishedAt ? new Date(parsed.data.publishedAt) : null,
  };

  const [row] = await db.insert(blogPostsTable).values(insertData).returning();
  res.status(201).json(serializePost(row));
});

router.get("/blog/:id", async (req, res): Promise<void> => {
  const params = GetBlogPostParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [row] = await db.select().from(blogPostsTable).where(eq(blogPostsTable.id, params.data.id));
  if (!row) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(serializePost(row));
});

router.patch("/blog/:id", async (req, res): Promise<void> => {
  const params = UpdateBlogPostParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateBlogPostBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const updateData = {
    ...parsed.data,
    ...(parsed.data.publishedAt !== undefined
      ? { publishedAt: parsed.data.publishedAt ? new Date(parsed.data.publishedAt) : null }
      : {}),
  };

  const [row] = await db
    .update(blogPostsTable)
    .set(updateData)
    .where(eq(blogPostsTable.id, params.data.id))
    .returning();

  if (!row) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(serializePost(row));
});

router.delete("/blog/:id", async (req, res): Promise<void> => {
  const params = DeleteBlogPostParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  await db.delete(blogPostsTable).where(eq(blogPostsTable.id, params.data.id));
  res.sendStatus(204);
});

export default router;
