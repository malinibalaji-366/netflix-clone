import { useEffect, useState } from "react";
import axios from "axios";
import "./Banner.css";

function Banner() {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(
        "https://api.themoviedb.org/3/trending/all/week?api_key=70c3eccdbf75ffdb490f9626c8faf7b7"
      );

      const randomMovie =
        request.data.results[
          Math.floor(Math.random() * request.data.results.length)
        ];

      setMovie(randomMovie);
    }

    fetchData();
  }, []);

  return (
    <header
      className="banner"
      style={{
        backgroundImage: movie
          ? `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`
          : "",
      }}
    >
      <div className="banner-contents">
        <h1 className="banner-title">
          {movie?.title || movie?.name || "Movie"}
        </h1>

        <div className="banner-buttons">
          <button className="banner-button play">▶ Play</button>
          <button className="banner-button">+ My List</button>
        </div>

        <p className="banner-description">
          {movie?.overview?.slice(0, 150)}...
        </p>
      </div>

      <div className="banner-fadeBottom"></div>
    </header>
  );
}

export default Banner;
