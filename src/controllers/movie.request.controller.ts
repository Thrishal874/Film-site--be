import { Request, Response } from "express"
import { AUthRequest } from "../middleware/auth"
import {Movie} from "../models/movie.models"
import { MovieRequest } from "../models/movie.request"


export const requestMovies = async (req: Request, res: Response) => {
    try {
      console.log(req.body);
    const { title, imdb_code, movie_link } = req.body
    const requestedMovie = new MovieRequest({
        title,
        imdb_code,
        movie_link
    });

    await requestedMovie.save();
    res.status(201).json({
        message: "Movie requested",
        data: requestedMovie
    })
    } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Failed to request Movie" })
  }
}

export const getAllRequestedMovies = async (req: Request, res: Response) => {
    try {
    const requestedMovies = await MovieRequest.find();
    res.status(200).json({
        message: "Requested Movies fetched",
        data: requestedMovies
    })
    } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Failed to fetch requested Movies" })
  }
}

export const deleteRequestedMovie = async (req: Request, res: Response) => {
    try {
    const movieId = req.params.id as string;
    console.log("Requested Movie ID to delete:", movieId);
    const deletedMovieRequest = await MovieRequest.findByIdAndDelete(movieId)
    if (!deletedMovieRequest) {
        return res.status(404).json({ message: "Requested Movie not found" })   
    }
    res.status(200).json({
        message: "Requested Movie deleted"
    })
    } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Failed to delete requested Movie" })
    }
}