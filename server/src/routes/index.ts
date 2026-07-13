import { Router } from "express";
import authRoutes from "./auth.routes";
import movieRoutes from "./movie.routes";

import { generalApiRateLimit } from "../middlewares/ratelimit.middleware";
const router = Router();
router.use(generalApiRateLimit);

router.use("/auth", authRoutes);
router.use("/movie", movieRoutes);

export default router;
