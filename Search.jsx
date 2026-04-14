import { useState } from "react";
import axios from "axios";
import "./Search.css";

function Search({ apiKey, setSearchResults }) {
  const [query, setQuery] = useState("");

  const searchMovies = async (value) => {
    setQuery(value);

    if (!value) {
      setSearchResults([]);
      return;
    }

    const response = await axios.get(
      `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${value}`
    );

    setSearchResults(response.data.results);
  };

  return (
    <div className="search">
      <input
        type="text"
        placeholder="🔍 Search movies..."
        value={query}
        onChange={(e) => searchMovies(e.target.value)}
        className="search-input"
      />
    </div>
  );
}

export default Search;
    