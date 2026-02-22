import MovieModel from '../models/Movie.js';

// Resolvers define the technique for fetching the types defined in the schema.
const movieResolvers = {
  Query: {
    // Get all movies
    getAllMovies: async () => {
      try {
        const movies = await MovieModel.find();
        return movies;
      } catch (error) {
        throw new Error(`Error fetching movies: ${error.message}`);
      }
    },

    // Get movie by ID
    getMovieById: async (_, { id }) => {
      try {
        const movie = await MovieModel.findById(id);
        if (!movie) {
          throw new Error('Movie not found');
        }
        return movie;
      } catch (error) {
        throw new Error(`Error fetching movie: ${error.message}`);
      }
    },

    // Get movies by Director name using static method
    getMoviesByDirector: async (_, { director_name }) => {
      try {
        const movies = await MovieModel.findByDirector(director_name);
        return movies;
      } catch (error) {
        throw new Error(`Error fetching movies by director: ${error.message}`);
      }
    }
  },

  Mutation: {
    // Add a new movie
    addMovie: async (_, { name, director_name, production_house, release_date, rating }) => {
      try {
        const newMovie = new MovieModel({
          name,
          director_name,
          production_house,
          release_date,
          rating
        });
        const savedMovie = await newMovie.save();
        return savedMovie;
      } catch (error) {
        throw new Error(`Error adding movie: ${error.message}`);
      }
    },

    // Update an existing movie
    updateMovie: async (_, { id, name, director_name, production_house, release_date, rating }) => {
      try {
        const updateData = {};
        if (name !== undefined) updateData.name = name;
        if (director_name !== undefined) updateData.director_name = director_name;
        if (production_house !== undefined) updateData.production_house = production_house;
        if (release_date !== undefined) updateData.release_date = release_date;
        if (rating !== undefined) updateData.rating = rating;

        const updatedMovie = await MovieModel.findByIdAndUpdate(
          id,
          updateData,
          { new: true, runValidators: true }
        );

        if (!updatedMovie) {
          throw new Error('Movie not found');
        }
        return updatedMovie;
      } catch (error) {
        throw new Error(`Error updating movie: ${error.message}`);
      }
    },

    // Delete a movie by ID
    deleteMovie: async (_, { id }) => {
      try {
        const deletedMovie = await MovieModel.findByIdAndDelete(id);
        if (!deletedMovie) {
          throw new Error('Movie not found');
        }
        return deletedMovie;
      } catch (error) {
        throw new Error(`Error deleting movie: ${error.message}`);
      }
    }
  }
};

export default movieResolvers;