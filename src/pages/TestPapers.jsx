import React from 'react';

const TestPapers = () => {
  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4" data-id="test-papers-title">
          Test & Papers
        </h1>
        <p className="text-gray-600" data-id="test-papers-description">
          Access your tests, assignments, and examination papers.
        </p>
      </div>
    </div>
  );
};

export default TestPapers;