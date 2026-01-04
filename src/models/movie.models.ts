import mongoose, { Schema } from "mongoose"

export interface IMOVIE extends Document {
  _id: mongoose.Types.ObjectId
  "title": string
  "imdb_code": string
  "movie_link": string
  "image_link": string
  "backdrop_path": string
  "year": number
  "rating": number
  "views": number
  "video_id": string
  "genre": string[]
  "description" : string
}


const userSchema = new Schema<IMOVIE>({
    title: { type: String, required: true },
    imdb_code: { type: String, required: true },
    movie_link: { type: String, required: true },
    image_link: { type: String, required: true },
    backdrop_path: { type: String, required: true },
    year: { type: Number, required: true },
    rating: { type: Number, required: true },
    views: { type: Number, required: true },
    video_id: { type: String, required: true },
    genre: { type: [String], required: true },
    description: { type: String, required: true }
})

export const Movie = mongoose.model<IMOVIE>("Movie", userSchema)