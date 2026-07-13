import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { searchMovieController } from "../controllers/movie";

const router = Router();

router.get("/search", authMiddleware, searchMovieController);

export default router;
