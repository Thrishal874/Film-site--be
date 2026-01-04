import { Router } from "express";
import { createMovie, getAllMovie, editMovie, deleteMovie, getMovieById, serchMovies  } from "../controllers/movie.controller";
import { requireRole } from "../middleware/role";
import { Role } from "../models/user.models";
import { authenticate } from "../middleware/auth";

const router = Router();

router.post("/create",
  authenticate,
  requireRole([Role.ADMIN]),
  createMovie
)

router.get("/getAll",
    getAllMovie
)

router.put("/update/:id",
  authenticate,
  requireRole([Role.ADMIN]),
  editMovie
)

router.delete("/delete/:id",
  authenticate,
  requireRole([Role.ADMIN]),
   deleteMovie
)

router.get("/:id",
  getMovieById
)

router.get("/",
  serchMovies
)



export default router