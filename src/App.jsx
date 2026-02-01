import React, { useState } from 'react';
import axios from 'axios';
import MoodSelector from './MoodSelector';
import MovieGrid from './MovieGrid';

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentMood, setCurrentMood] = useState('');

  const fetchMovies = async (endpoint) => {
    setLoading(true);
    setError(null);
    setMovies([]);
    setCurrentMood(endpoint);

    try {
      // Using axios for data fetching
      const response = await axios.get(`https://api.sampleapis.com/movies/${endpoint}`);
      setMovies(response.data);
    } catch (err) {
      console.error("Failed to fetch movies:", err);
      setError('Failed to fetch movies. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 py-10">
      <div className="container mx-auto max-w-6xl">
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-2">
            Mood Matcher
          </h1>
          <p className="text-gray-400 text-lg">Find the perfect movie for your mood</p>
        </header>

        <main>
          <MoodSelector onMoodSelect={fetchMovies} />
          <MovieGrid movies={movies} loading={loading} error={error} />
        </main>
        
        <footer className="mt-20 text-center text-gray-600 text-sm">
          <p>Powered by SampleAPIs • Built with React & Tailwind</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
