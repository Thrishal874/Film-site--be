import { Request, Response } from "express"
import { AUthRequest } from "../middleware/auth"
import {Movie} from "../models/movie.models"



export const createMovie = async (req: AUthRequest, res: Response) => {
  try {
    const { title, imdb_code, movie_link, image_link, backdrop_path, year, rating, views, video_id, genre, description } = req.body

    // "one,two,tree"
    const newMovie = new Movie({
    title,
    imdb_code,
    movie_link,
    image_link,
    backdrop_path,
    year,
    rating,
    views,
    video_id,
    description,
    genre: Array.isArray(genre)
        ? genre
        : typeof genre === "string"
        ? genre.split(",").map(g => g.trim())
        : [],
    author: req.user.sub
    });

    await newMovie.save();

    res.status(201).json({
      message: "Post created",
      data: newMovie
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Fail to create post" })
  }
}


export const getAllMovie = async (req: Request, res: Response) => {
  try {
    // pagination
    const page = parseInt(req.query.page as string) | 1
    const limit = parseInt(req.query.limit as string) | 10
    const skip = (page - 1) * limit

    const movies = await Movie.find()
      .sort({ createdAt: -1 }) // change order
      .skip(skip) // ignore data for pagination
      .limit(limit) // data cound currently need

    const total = await Movie.countDocuments()
    res.status(200).json({
      message: "Movie data",
      data: movies,
      totalPages: Math.ceil(total / limit),
      totalCount: total,
      page
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Failed to fetch Movie" })
  }
}

export const editMovie = async (req: Request, res: Response) => {
    try {
    const movieId = req.params.id as string;
    console.log("Movie ID to edit:", movieId);

    const { title, imdb_code, movie_link, image_link, backdrop_path, year, rating, views, video_id, genre, description } = req.body
    const updatedMovie = await Movie.findByIdAndUpdate(
        movieId,
        {
            title,
            imdb_code,
            movie_link,
            image_link,
            backdrop_path,
            year,
            rating,
            views,
            video_id,
            genre,
            description
        },
        { new: true } // return the updated document
    )
    if (!updatedMovie) {
        return res.status(404).json({ message: "Movie not found" })
    }
    res.status(201).json({
        message: "Movie updated",
        data: updatedMovie
    })
    } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Failed to edit Movie" })
  }
}


export const deleteMovie = async (req: Request, res: Response) => {
    try {
    const movieId = req.params.id as string;
    console.log("Movie ID to delete:", movieId);
    const deletedMovie = await Movie.findByIdAndDelete(movieId)
    if (!deletedMovie) {
        return res.status(404).json({ message: "Movie not found" })
    }
    res.status(200).json({
        message: "Movie deleted"
    })
    } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Failed to delete Movie" })
  }
}

export const getMovieById = async (req: Request, res: Response) => {
    try {
    const movieId = req.params.id as string;
    console.log("Movie ID to fetch:", movieId);
    const movie = await Movie.findById(movieId)
    if (!movie) {
        return res.status(404).json({ message: "Movie not found" })
    }

    res.status(200).json({
        message: "Movie data",
        data: movie
    })

    } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Failed to fetch Movie" })
    }

}

export const serchMovies = async (req: Request, res: Response) => {
    try {
    const query = req.query.search as string
    console.log("Search query:", query);
    const movies = await Movie.find({
        $or: [
            { title: { $regex: query, $options: "i" } },
            { genre: { $regex: query, $options: "i" } },
            { description: { $regex: query, $options: "i" } }
        ]
    })
    res.status(200).json({
        message: "Search results",
        data: movies
    })
    } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Failed to search Movie" })
  }
}





