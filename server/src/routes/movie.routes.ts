import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import {
  movieDetailController,
  searchMovieController,
} from "../controllers/movie";

const router = Router();

router.get("/search", authMiddleware, searchMovieController);
router.get("/:id", authMiddleware, movieDetailController);

export default router;
