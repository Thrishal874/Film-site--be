import mangoose, { Schema } from "mongoose";

export interface IMOVIEREQUEST extends Document {
    _id: mangoose.Types.ObjectId
    title: string
    imdb_code: string
    movie_link: string
}

const movieRequestSchema = new Schema<IMOVIEREQUEST>({
    title: { type: String, required: true },
    imdb_code: { type: String, unique: true , required: true },
    movie_link: { type: String, required: true }
})

export const MovieRequest = mangoose.model<IMOVIEREQUEST>("MovieRequest", movieRequestSchema);