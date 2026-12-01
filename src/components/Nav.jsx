import { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/fes-logo.png";

const API_KEY = "5272e65";

function Nav({ setMovies, setLoading, setSearchTerm, setError }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const fetchMovies = useCallback(
    async (term) => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(term)}`
        );
        const data = await response.json();

        setSearchTerm(term);

        if (data.Response === "True") {
          setMovies(data.Search);
        } else {
          setMovies([]);
          setError(data.Error || "No movies found.");
        }
      } catch (err) {
        setMovies([]);
        setError("Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [setMovies, setLoading, setSearchTerm, setError]
  );

  // Load default movies on initial page load
  useEffect(() => {
    fetchMovies("avengers");
  }, [fetchMovies]);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    fetchMovies(trimmed);
    navigate("/"); // Returns to the grid if searching from a MovieDetails page
  }

  return (
    <nav className="nav">
      <Link to="/" className="logo">
        <img
          src={logo}
          alt="Simplified Flix logo"
          className="logo__img"
          width="50"
        />
        <div className="logo__title">
          <span>Simplified</span> Flix
        </div>
      </Link>

      <form className="search-form" id="searchForm" onSubmit={handleSubmit}>
        <div className="search-form__group">
          <input
            className="search-form__input"
            type="text"
            id="searchInput"
            placeholder="Search movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            required
          />
          <button
            className="search-form__button"
            type="submit"
            aria-label="Search"
          >
            <svg
              className="search-form__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </div>
      </form>
    </nav>
  );
}

export default Nav;