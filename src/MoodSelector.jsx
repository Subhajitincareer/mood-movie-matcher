import React from 'react';

const moods = [
  { id: 'comedy', label: '😂 I want to laugh', endpoint: 'comedy', color: 'bg-yellow-500 hover:bg-yellow-600' },
  { id: 'horror', label: '😨 Scare me', endpoint: 'horror', color: 'bg-red-600 hover:bg-red-700' },
  { id: 'animation', label: '👪 Feeling nostalgic', endpoint: 'animation', color: 'bg-blue-500 hover:bg-blue-600' },
];

const MoodSelector = ({ onMoodSelect }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 mb-12">
      <h2 className="text-3xl font-bold mb-4 text-center">How are you feeling today?</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {moods.map((mood) => (
          <button
            key={mood.id}
            onClick={() => onMoodSelect(mood.endpoint)}
            className={`${mood.color} text-white font-bold py-3 px-6 rounded-full shadow-lg transform transition-transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-opacity-50`}
          >
            {mood.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MoodSelector;
