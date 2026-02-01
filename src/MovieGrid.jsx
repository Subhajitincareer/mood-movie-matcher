import React, { useState } from 'react';

const MovieCard = ({ movie }) => {
  const [imgError, setImgError] = useState(false);
  const hasValidPoster = movie.posterURL && movie.posterURL !== 'N/A';

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300 group">
      <div className="relative aspect-[2/3] overflow-hidden bg-gray-800">
        {!imgError && hasValidPoster ? (
          <img
            src={movie.posterURL}
            alt={movie.title}
            onError={() => setImgError(true)}
            loading="lazy"
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gray-700 text-gray-500 p-4 text-center">
            <span className="text-5xl mb-2">🎬</span>
            <span className="text-xs">No Poster Available</span>
          </div>
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
           <p className="text-white font-medium text-sm line-clamp-2">{movie.title}</p>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold truncate text-gray-100" title={movie.title}>
          {movie.title}
        </h3>
      </div>
    </div>
  );
};

const MovieGrid = ({ movies, loading, error }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-400 p-8 bg-red-900/20 rounded-lg">
        <p className="text-xl">⚠️ {error}</p>
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="text-center text-gray-500 mt-10">
        <p>Select a mood to see movie recommendations!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default MovieGrid;
