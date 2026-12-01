import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import MovieCard from "../components/MovieCard";

function Home() {
  const { movies, loading, searchTerm, error } = useOutletContext();
  const [sortBy, setSortBy] = useState("default");

  function getSortedMovies() {
    const copy = [...movies];

    if (sortBy === "a-z") {
      copy.sort((a, b) => a.Title.localeCompare(b.Title));
    } else if (sortBy === "z-a") {
      copy.sort((a, b) => b.Title.localeCompare(a.Title));
    } else if (sortBy === "newest") {
      copy.sort((a, b) => (parseInt(b.Year) || 0) - (parseInt(a.Year) || 0));
    } else if (sortBy === "oldest") {
      copy.sort((a, b) => (parseInt(a.Year) || 0) - (parseInt(b.Year) || 0));
    }

    return copy;
  }

  const displayedMovies = getSortedMovies();

  return (
    <>
      <div className="controls">
        <p id="resultsInfo" className="resultsInfo">
          <span>Showing: </span>
          {searchTerm}
        </p>
        <div>
          <label htmlFor="sortSelect">Sort:</label>
          <select
            id="sortSelect"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="a-z">A - Z</option>
            <option value="z-a">Z - A</option>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>
      </div>

      <div className="movies-grid" id="moviesGrid">
        {loading ? (
          Array.from({ length: 8 }).map((_, index) => (
            <div className="movie-card--skeleton" key={index}>
              <div className="movie-card__img--skeleton" />
              <div className="movie-card__title--skeleton" />
              <div className="movie-card__year--skeleton" />
            </div>
          ))
        ) : error ? (
          <p className="no-results">{error}</p>
        ) : (
          displayedMovies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))
        )}
      </div>
    </>
  );
}

export default Home;
