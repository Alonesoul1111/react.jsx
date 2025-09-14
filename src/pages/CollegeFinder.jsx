import React from "react";

const CollegeFinder = () => {
  return (
    <div className="p-4 sm:p-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sm:p-8 text-center">
        <h1
          className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4"
          data-id="college-finder-title"
        >
          College Finder
        </h1>
        <p
          className="text-gray-600 text-sm sm:text-base max-w-xl mx-auto"
          data-id="college-finder-description"
        >
          🚧 This feature is currently in development.  
          Check back soon to explore colleges tailored to your goals!
        </p>
      </div>
    </div>
  );
};

export default CollegeFinder;
