import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import {
  movieDetailController,
  searchMovieController,
} from "../controllers/movie";
import { validate } from "../middlewares/validate.middleware";
import { searchQuerySchema } from "../validations/movie.validation";

const router = Router();

router.get(
  "/search",
  authMiddleware,
  validate(searchQuerySchema, "query"),
  searchMovieController,
);
router.get("/:id", authMiddleware, movieDetailController);

export default router;
