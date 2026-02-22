# GraphQL Test Queries for Lab 05

Server URL: `http://localhost:4000/graphql`

You can test these queries using:
- GraphiQL interface at: http://localhost:4000/graphql
- Postman (set request type to POST, use GraphQL body)

---

## Mutations (Add Data First)

### 1. Add New Movie (Mutation)

```graphql
mutation {
  addMovie(
    name: "Inception"
    director_name: "Christopher Nolan"
    production_house: "Warner Bros."
    release_date: "2010-07-16"
    rating: 8.8
  ) {
    id
    name
    director_name
    production_house
    release_date
    rating
  }
}
```

### 2. Add More Movies

```graphql
mutation {
  addMovie(
    name: "The Matrix"
    director_name: "Wachowskis"
    production_house: "Warner Bros."
    release_date: "1999-03-31"
    rating: 8.7
  ) {
    id
    name
    director_name
  }
}
```

```graphql
mutation {
  addMovie(
    name: "The Dark Knight"
    director_name: "Christopher Nolan"
    production_house: "Warner Bros."
    release_date: "2008-07-18"
    rating: 9.0
  ) {
    id
    name
    director_name
  }
}
```

```graphql
mutation {
  addMovie(
    name: "Interstellar"
    director_name: "Christopher Nolan"
    production_house: "Paramount Pictures"
    release_date: "2014-11-07"
    rating: 8.6
  ) {
    id
    name
    director_name
  }
}
```

---

## Queries

### 3. Get All Movies

```graphql
query {
  getAllMovies {
    id
    name
    director_name
    production_house
    release_date
    rating
  }
}
```

### 4. Get Movie by ID

**Note:** Replace `MOVIE_ID_HERE` with an actual ID from the getAllMovies query

```graphql
query {
  getMovieById(id: "MOVIE_ID_HERE") {
    id
    name
    director_name
    production_house
    release_date
    rating
  }
}
```

### 5. Get Movies by Director Name (Using Static Method)

```graphql
query {
  getMoviesByDirector(director_name: "Christopher Nolan") {
    id
    name
    director_name
    production_house
    release_date
    rating
  }
}
```

---

## More Mutations

### 6. Update Movie

**Note:** Replace `MOVIE_ID_HERE` with an actual ID

```graphql
mutation {
  updateMovie(
    id: "MOVIE_ID_HERE"
    name: "Inception (Updated)"
    rating: 9.0
  ) {
    id
    name
    director_name
    production_house
    release_date
    rating
  }
}
```

### 7. Delete Movie by ID

**Note:** Replace `MOVIE_ID_HERE` with an actual ID

```graphql
mutation {
  deleteMovie(id: "MOVIE_ID_HERE") {
    id
    name
    director_name
  }
}
```

---

## Example Test Flow

1. **Add 3-4 movies** using the addMovie mutation
2. **Get all movies** to see the list and copy some IDs
3. **Get movie by ID** using one of the IDs
4. **Get movies by director** (e.g., "Christopher Nolan")
5. **Update a movie** using one of the IDs
6. **Delete a movie** using one of the IDs
7. **Get all movies again** to verify the changes

---

## Postman Instructions

1. Open Postman
2. Create a new request
3. Set method to **POST**
4. URL: `http://localhost:4000/graphql`
5. In the **Body** tab:
   - Select **GraphQL**
   - Paste any query/mutation from above
6. Click **Send**
7. Take screenshots of each operation

## GraphiQL Instructions

1. Open browser to `http://localhost:4000/graphql`
2. The GraphiQL interface will load
3. Paste any query/mutation from above in the left panel
4. Click the **Play** button or press Ctrl+Enter
5. View results in the right panel
6. Take screenshots of each operation
