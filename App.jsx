import Navbar from "./components/Navbar";
import Banner from "./components/banner";
import Row from "./components/row";
import Search from "./components/Search";
import { useState } from "react";

const API_KEY = "70c3eccdbf75ffdb490f9626c8faf7b7";
function App() {
  const [searchResults, setSearchResults] = useState([]);
  return (
    <div style={{ backgroundColor: "black", paddingTop: "60px" }}> 
      <Navbar />
      <Search apiKey={API_KEY} setSearchResults={setSearchResults}/>
      <Banner />
      {searchResults.length>0 && (
        <Row title="Search Results"
        movies={searchResults}/>
      )}
       <Row
        title="Trending"
        fetchUrl={`https://api.themoviedb.org/3/trending/all/week?api_key=${API_KEY}`}
      />

      <Row
        title="Top Rated"
        fetchUrl={`https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`}
      />
    </div>
  );
}

export default App;