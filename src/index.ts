import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import mongoose from "mongoose"
 import authRouter from "./routes/auth"
 import movieRouter from "./routes/movie"
 import movieRequestRouter from "./routes/movie.request"
import { authenticate } from "./middleware/auth"
// import postRouter from "./routes/post"
// import { authenticate } from "./middleware/auth"
// import { requireRole } from "./middleware/role"
// import { Role } from "./models/user.model"
// import aiRouter from "./routes/ai"

dotenv.config()

const PORT = process.env.PORT
const MONGO_URI = process.env.MONGO_URI as string

const app = express()

app.use(express.json())
app.use(
  cors({
    origin: ["http://localhost:8080"],
    methods: ["GET", "POST", "PUT", "DELETE"] // optional
  })
)

app.use("/api/v1/auth", authRouter)
app.use("/api/v1/Movies", movieRouter)
app.use("/api/v1/Movie", movieRequestRouter)



mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("DB connected")
  })
  .catch((err) => {
    console.error(err)
    process.exit(1)
  })

app.listen(PORT, () => {
  console.log("Server is running")
})