import { useState } from "react";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  const [imgError, setImgError] = useState(false);
  const hasPoster = movie.Poster && movie.Poster !== "N/A" && !imgError;

  return (
    <Link to={`/movie/${movie.imdbID}`} className="movie-card">
      {hasPoster ? (
        <img
          className="movie-card__img"
          src={movie.Poster}
          alt={movie.Title}
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="movie-card__poster-placeholder">
          No Poster Available
        </div>
      )}
      <h2 className="movie-card__title">{movie.Title}</h2>
      <p className="movie-card__year">{movie.Year}</p>
    </Link>
  );
}

export default MovieCard;