import { useState } from "react";
import { Outlet } from "react-router-dom";
import Nav from "./Nav";

function Layout() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("avengers");
  const [error, setError] = useState("");

  return (
    <>
      <Nav
        setMovies={setMovies}
        setLoading={setLoading}
        setSearchTerm={setSearchTerm}
        setError={setError}
      />

      <main className="main">
        {/* Child routes (Home / MovieDetails) render here */}
        <Outlet context={{ movies, loading, searchTerm, error }} />
      </main>

      <footer>
        <p>Created by Simplified.org. Powered by OMDBapi.</p>
      </footer>
    </>
  );
}

export default Layout;