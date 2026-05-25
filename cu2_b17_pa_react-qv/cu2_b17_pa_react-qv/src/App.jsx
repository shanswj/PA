import React, { useState, useEffect } from "react";
import { fetchGames, fetchGenres, fetchPlatforms, fetchYears ,API_URL} from "./utils/api"

// } ${api URL$}
/*
  INSTRUCTION:
  - import fetchGames, fetchGenres, fetchPlatforms, fetchYears, and API_URL from the utils/api.js file
*/


function App() {
  // State for data
  const [games, setGames] = useState([]); 
  const [genres, setGenres] = useState([]); 
  const [platforms, setPlatforms] = useState([]); 
  const [years, setYears] = useState([]); 

  // State for filters, search and sort
  const [genre, setGenre] = useState("");
  const [platform, setPlatform] = useState("");
  const [year, setYear] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  
  // Fetch filter options on mount
  useEffect (() => {
    fetchGenres().then(setGenres);
    fetchPlatforms().then(setPlatforms);
    fetchYears().then(setYears);
  },[]);
  
  //Fetch shows whenever filters, search, or sort change
  useEffect(() => {
    const params= {};
    if (genre) params.genre = genre;
    if (platform) params.platform = platform;
    if (year) params.year = year;
    if (search) params.search = search;
    if (sort) params.sort = sort;

    fetchGames(params).then(setGames);
  }, [genre, platform, year, search, sort]);

  /*
  INSTRUCTIONS:
  - use useState to store the data for the games, genres, platforms, and years
  - use useState to store the data for the genre, platform, year, search, and sort
  */

  /*
  INSTRUCTIONS:
  - use useEffect to fetch the data for the games using the fetchGames function
  - use useEffect to fetch the data for the genres using the fetchGenres function
  - use useEffect to fetch the data for the platforms using the fetchPlatforms function
  - use useEffect to fetch the data for the years using the fetchYears function
  */

  return (
    <div className="app">
      <h1>Video Games</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="">All Genres</option>
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>

        <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
          <option value="">All Types</option>
          {platforms.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <select value={year} onChange={(e) => setYear(e.target.value)}>
          <option value="">All Years</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort By</option>
          <option value="title">Title</option>
          <option value="year">Year</option>
        </select>
      </div>

      {games.length === 0 ? (
        <p>No shows found</p>
      ) : (
        <div className="card-container">
          {games.map((game) => (
            
            <div className="card" key={game.title}>
              <img className="card-image" src={`${API_URL}${game.image}`} alt={game.title} />
              <p className="card-category">{game.genre}</p>
              <h2 className="card-title">{game.title}</h2>
              <p className="card-difficulty">{game.platform}</p>
              <p className="card-price">{game.year}</p>
              
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default App;
