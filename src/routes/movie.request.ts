import e, { Router } from "express";
import { requestMovies, deleteRequestedMovie, getAllRequestedMovies  } from "../controllers/movie.request.controller";
import { requireRole } from "../middleware/role";
import { Role } from "../models/user.models";
import { authenticate } from "../middleware/auth";


const router = Router();

router.post("/request",
  requestMovies
)

router.get("/getAll", 
    authenticate,
    requireRole([Role.ADMIN]),
    getAllRequestedMovies
)

router.delete("/delete/:id",
  authenticate,
  requireRole([Role.ADMIN]),
  deleteRequestedMovie
)

export default router