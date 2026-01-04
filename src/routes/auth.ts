import { Router } from "express"
import {
  registerUser,
  login
} from "../controllers/auth.controller"

const router = Router()

// register (only USER) - public
router.post("/register", registerUser)
router.post("/login", login)

export default router