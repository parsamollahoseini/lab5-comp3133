# Lab 05 - GraphQL Completion Summary

## ✅ All Requirements Completed

### 1. GraphQL Schema Created
- **File:** `schemas/schema.js`
- Defined Movie type with fields: id, name, director_name, production_house, release_date, rating
- Created Query type with 3 queries
- Created Mutation type with 3 mutations

### 2. Queries Implemented

#### ✅ Get All Movies
- **Query:** `getAllMovies`
- **Resolver:** `movieResolvers.Query.getAllMovies`
- Returns array of all movies from MongoDB

#### ✅ Get Movie by ID
- **Query:** `getMovieById(id: ID!)`
- **Resolver:** `movieResolvers.Query.getMovieById`
- Returns single movie by its MongoDB ObjectId

#### ✅ Get Movies by Director Name (Using Static Method)
- **Query:** `getMoviesByDirector(director_name: String!)`
- **Resolver:** `movieResolvers.Query.getMoviesByDirector`
- **Uses static method:** `MovieModel.findByDirector()` defined in `models/Movie.js:46`
- Returns array of movies filtered by director name

### 3. Mutations Implemented

#### ✅ Insert New Movie
- **Mutation:** `addMovie(...)`
- **Resolver:** `movieResolvers.Mutation.addMovie`
- Creates and saves new movie to MongoDB
- All fields required: name, director_name, production_house, release_date, rating

#### ✅ Update Movie
- **Mutation:** `updateMovie(id: ID!, ...)`
- **Resolver:** `movieResolvers.Mutation.updateMovie`
- Updates existing movie by ID
- All fields optional except ID
- Uses `findByIdAndUpdate` with validation

#### ✅ Delete Movie by ID
- **Mutation:** `deleteMovie(id: ID!)`
- **Resolver:** `movieResolvers.Mutation.deleteMovie`
- Deletes movie by MongoDB ObjectId
- Returns deleted movie data

## 🧪 Testing Results

All operations have been tested and verified working:

1. **✅ addMovie** - Successfully created movies in MongoDB Atlas
2. **✅ getAllMovies** - Retrieved all movies from database
3. **✅ getMovieById** - Retrieved specific movie by ID
4. **✅ getMoviesByDirector** - Retrieved movies by director using static method
5. **✅ updateMovie** - Updated movie rating successfully
6. **✅ deleteMovie** - Deleted movie and verified removal

## 🔧 Configuration

### MongoDB Atlas Connection
- **Cluster:** lab3-restaurants.qdn1sid.mongodb.net
- **Database:** lab05_movies
- **Status:** ✅ Connected

### Server
- **URL:** http://localhost:4000/graphql
- **Status:** ✅ Running
- **GraphiQL Interface:** Available at server URL

## 📁 Key Files

1. **schemas/schema.js** - GraphQL type definitions (schema)
2. **resolvers/resolvers.js** - Query and mutation resolvers
3. **models/Movie.js** - Mongoose model with static method `findByDirector`
4. **index.js** - Apollo Server setup and MongoDB connection
5. **.env** - Environment variables (MongoDB credentials, port)

## 📝 Next Steps for Submission

1. **Screenshots:**
   - Use the queries in `GRAPHQL_TEST_QUERIES.md`
   - Open http://localhost:4000/graphql in browser (GraphiQL)
   - OR use Postman with the provided queries
   - Take screenshots of each operation showing the results

2. **Project ZIP:**
   - Delete `node_modules` folder before zipping
   - Create ZIP of entire project folder

3. **GitHub:**
   - Initialize git repository if not already done
   - Push all code to GitHub
   - Submit the repository link

## 🎯 Lab Requirements Met

- ✅ GraphQL schema created
- ✅ Get all movies query
- ✅ Get movie by ID query
- ✅ Get movies by Director name using static method
- ✅ Insert new movie mutation
- ✅ Update movie mutation
- ✅ Delete movie by ID mutation
- ✅ Connected to MongoDB Atlas
- ✅ Server running and tested
