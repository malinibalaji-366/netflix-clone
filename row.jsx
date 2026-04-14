import { useEffect, useState } from "react";
import axios from "axios";
import movieTrailer from "movie-trailer";
import "./Row.css";

function Row({ title, fetchUrl, movies: propMovies }) {
  const [movies, setMovies] = useState(propMovies || []);
  const [trailerUrl, setTrailerUrl] = useState("");

  useEffect(() => {
    if (!propMovies) {
      async function fetchData() {
        const request = await axios.get(fetchUrl);
        setMovies(request.data.results);
      }
      fetchData();
    }
  }, [fetchUrl, propMovies]);

  const handleClick = (movie) => {
    if (trailerUrl) {
      setTrailerUrl("");
    } else {
      movieTrailer(movie?.title || movie?.name || "")
        .then((url) => {
          const urlParams = new URLSearchParams(new URL(url).search);
          setTrailerUrl(urlParams.get("v"));
        })
        .catch((error) => console.log(error));
    }
  };

  return (
    <div className="row">
      <h2>{title}</h2>

      <div className="row-posters">
        {movies?.map((movie) => (
          <img
            key={movie.id}
            className="row-poster"
            onClick={() => handleClick(movie)}
            src={
              movie.poster_path
                ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
                : ""
            }
          />
        ))}
      </div>

      {/* 🎬 Trailer Modal */}
      {trailerUrl && (
        <>
          <div className="overlay" onClick={() => setTrailerUrl("")}></div>

          <div className="trailer-modal">
            <iframe
              src={`https://www.youtube.com/embed/${trailerUrl}`}
              title="YouTube video"
              allowFullScreen
            ></iframe>

            <button
              className="close-btn"
              onClick={() => setTrailerUrl("")}
            >
              ❌
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Row;