import e from "cors"
import mongoose, { Document, Schema } from "mongoose"

export enum Role {
  ADMIN = "ADMIN",
}

export interface IUSER extends Document {
  _id: mongoose.Types.ObjectId
  email: string
  password: string
  roles: Role[]
}

const movieSchema = new Schema<IUSER>({
  email: { type: String, unique: true, lowercase: true, required: true },
  password: { type: String, required: true },
  roles: { type: [String], enum: Object.values(Role), default: [Role.ADMIN] },
  
})

export const User = mongoose.model<IUSER>("User", movieSchema)