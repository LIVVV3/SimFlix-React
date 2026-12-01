import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";

const API_KEY = "5272e65";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    async function fetchMovieDetails() {
      setLoading(true);
      setError("");
      setImgError(false);

      try {
        const response = await fetch(
          `https://www.omdbapi.com/?i=${encodeURIComponent(id)}&apikey=${API_KEY}`
        );
        const data = await response.json();

        if (data.Response === "True") {
          setMovie(data);
        } else {
          setError(data.Error || "Movie details not found.");
        }
      } catch (err) {
        setError("Failed to load movie details. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchMovieDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="movie-details__container">
        <div className="movie-details__back">
          <Link to="/" className="movie-details__back-link">
            ← Back to Movies
          </Link>
        </div>

        <div className="movie-details__content">
          <div className="movie-details__poster--wrapper">
            <div className="movie-details__poster--skeleton" />
            <div className="movie-details__info--skeleton">
              <div className="movie-details__title--skeleton" />
              <div className="movie-details__info-line--skeleton" />
              <div className="movie-details__info-line--skeleton" />
              <div className="movie-details__info-line--skeleton" />
            </div>
          </div>

          <div className="movie-details__text--wrapper">
            {Array.from({ length: 5 }).map((_, index) => (
              <div className="movie-details__detail--skeleton" key={index}>
                <div className="movie-details__detail-title--skeleton" />
                <div className="movie-details__detail-text--skeleton" />
                <div className="movie-details__detail-text--skeleton" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="movie-details__container">
        <div className="movie-details__back">
          <Link to="/" className="movie-details__back-link">
            ← Back to Movies
          </Link>
        </div>
        <p>{error}</p>
      </div>
    );
  }

  const hasPoster = movie.Poster && movie.Poster !== "N/A" && !imgError;

  return (
    <div className="movie-details__container">
      <div className="movie-details__back">
        <Link to="/" className="movie-details__back-link">
          ← Back to Movies
        </Link>
      </div>

      <div className="movie-details__content">
        <div className="movie-details__poster--wrapper">
          {hasPoster ? (
            <img
              className="movie-details__poster"
              src={movie.Poster}
              alt={movie.Title}
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="movie-details__poster-placeholder">
              No Poster Available
            </div>
          )}

          <div className="movie-details__info">
            <h1 className="movie-details__title">{movie.Title}</h1>
            <p className="movie-details__year">
              <strong>Year:</strong> {movie.Year}
            </p>
            <p className="movie-details__rating">
              <strong>IMDb Rating:</strong> {movie.imdbRating} / 10 ({movie.Rated})
            </p>
            <p className="movie-details__released">
              <strong>Released:</strong> {movie.Released}
            </p>
          </div>
        </div>

        <div className="movie-details__text--wrapper">
          <div className="movie-details__detail">
            <h3>Plot</h3>
            <p>{movie.Plot}</p>
          </div>
          <div className="movie-details__detail">
            <h3>Genre</h3>
            <p>{movie.Genre}</p>
          </div>
          <div className="movie-details__detail">
            <h3>Director</h3>
            <p>{movie.Director}</p>
          </div>
          <div className="movie-details__detail">
            <h3>Actors</h3>
            <p>{movie.Actors}</p>
          </div>
          <div className="movie-details__detail">
            <h3>Runtime</h3>
            <p>{movie.Runtime}</p>
          </div>
          <div className="movie-details__detail">
            <h3>Awards</h3>
            <p>{movie.Awards}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;