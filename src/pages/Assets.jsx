import React from 'react';

const Assets = () => {
  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4" data-id="assets-title">
          Assets
        </h1>
        <p className="text-gray-600" data-id="assets-description">
          Manage your learning assets and resources here.
        </p>
      </div>
    </div>
  );
};

export default Assets;