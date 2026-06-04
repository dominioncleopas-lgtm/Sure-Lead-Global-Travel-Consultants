import { Router, type IRouter } from "express";
import { db, scholarshipsTable, universitiesTable, internshipsTable, testimonialsTable, consultationsTable, leadsTable } from "@workspace/db";
import { count, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/stats", async (_req, res): Promise<void> => {
  // Return fixed milestone stats for the public page
  res.json({
    studentsAdmitted: 1250,
    scholarshipsSecured: 340,
    countriesServed: 45,
    partnerInstitutions: 200,
  });
});

router.get("/stats/dashboard", async (_req, res): Promise<void> => {
  const [[scholarshipsCount], [universitiesCount], [internshipsCount], [testimonialsCount], [consultationsCount], [leadsCount]] = await Promise.all([
    db.select({ count: count() }).from(scholarshipsTable),
    db.select({ count: count() }).from(universitiesTable),
    db.select({ count: count() }).from(internshipsTable),
    db.select({ count: count() }).from(testimonialsTable),
    db.select({ count: count() }).from(consultationsTable),
    db.select({ count: count() }).from(leadsTable),
  ]);

  const [recentLeads, recentBookings] = await Promise.all([
    db.select().from(leadsTable).orderBy(desc(leadsTable.createdAt)).limit(5),
    db.select().from(consultationsTable).orderBy(desc(consultationsTable.createdAt)).limit(5),
  ]);

  res.json({
    totalLeads: leadsCount.count,
    totalBookings: consultationsCount.count,
    totalTestimonials: testimonialsCount.count,
    totalScholarships: scholarshipsCount.count,
    totalUniversities: universitiesCount.count,
    totalInternships: internshipsCount.count,
    recentLeads: recentLeads.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() })),
    recentBookings: recentBookings.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() })),
  });
});

export default router;
