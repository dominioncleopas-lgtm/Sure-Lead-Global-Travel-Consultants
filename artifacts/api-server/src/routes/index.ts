import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import statsRouter from "./stats";
import scholarshipsRouter from "./scholarships";
import universitiesRouter from "./universities";
import internshipsRouter from "./internships";
import blogRouter from "./blog";
import testimonialsRouter from "./testimonials";
import consultationsRouter from "./consultations";
import leadsRouter from "./leads";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(statsRouter);
router.use(scholarshipsRouter);
router.use(universitiesRouter);
router.use(internshipsRouter);
router.use(blogRouter);
router.use(testimonialsRouter);
router.use(consultationsRouter);
router.use(leadsRouter);

export default router;
