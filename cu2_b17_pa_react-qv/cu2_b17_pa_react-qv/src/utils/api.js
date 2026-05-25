import axios from "axios";

export const API_URL = "http://localhost:5123";

// Fetch shows with optional filters, search, and sort
export const fetchGames = async (params = {}) => {
  const response = await axios.get(`${API_URL}/games`, { params });
  return response.data;
};

// Fetch all unique genres
export const fetchGenres = async () => {
  const response = await axios.get(`${API_URL}/genres`);
  return response.data;
};

// Fetch all unique types
export const fetchPlatforms = async () => {
  const response = await axios.get(`${API_URL}/platforms`);
  return response.data;
};

// Fetch unique years from shows data
export const fetchYears = async () => {
    const games = await fetchGames();
    const years = [...new Set(games.map((game) => game.year))];
    years.sort((a, b) => a - b);
    return years;
  };


/*
  INSTRUCTIONS:
  - create and export a constant API_URL that contains the base URL for the API
  - create a function fetchGames that fetches the games from the API
  - create a function fetchGenres that fetches the genres from the API
  - create a function fetchPlatforms that fetches the platforms from the API
  - create a function fetchYears that fetches the unique years from the games data
*/
