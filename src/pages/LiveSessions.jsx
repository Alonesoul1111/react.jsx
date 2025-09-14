import React from 'react';

const LiveSessions = () => {
  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4" data-id="live-sessions-title">
          Live Sessions
        </h1>
        <p className="text-gray-600" data-id="live-sessions-description">
          Join live interactive sessions with instructors and fellow students.
        </p>
      </div>
    </div>
  );
};

export default LiveSessions;