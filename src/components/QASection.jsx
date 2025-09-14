import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

/**
 * QASection
 * - Displays a list of student questions for the course
 * - Includes a filter dropdown placeholder
 */
const QASection = () => {
  const [filter] = useState("Last 7 Days");

  const questions = [
    {
      id: 1,
      name: "Lana Steiner",
      avatar:
        "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=60",
      date: "7 days ago",
      text: "This is going to be the placeholder for the question which will be asked by student in Q&A section",
    },
    {
      id: 2,
      name: "Lana Steiner",
      avatar:
        "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=60",
      date: "7 days ago",
      text: "This is going to be the placeholder for the question which will be asked by student in Q&A section",
    },
    {
      id: 3,
      name: "Lana Steiner",
      avatar:
        "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=60",
      date: "7 days ago",
      text: "This is going to be the placeholder for the question which will be asked by student in Q&A section",
    },
  ];

  return (
    <div
      className="bg-white rounded-lg p-6 shadow-sm"
      data-id="qa-section"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2
            className="text-lg font-semibold text-gray-900"
            data-id="qa-title"
          >
            Q&amp;A
          </h2>
          <p
            className="text-gray-600 text-sm"
            data-id="qa-subtitle"
          >
            View &amp; learn through the questions asked by other students.
          </p>
        </div>

        {/* Filter button (future dropdown) */}
        <div className="relative">
          <button
            type="button"
            className="flex items-center bg-gray-50 border border-gray-200 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
            aria-label="Filter questions"
            data-id="qa-filter"
          >
            {filter}
            <ChevronDown className="w-4 h-4 ml-2 text-gray-500" />
          </button>
        </div>
      </div>

      {/* Questions list */}
      <div className="divide-y divide-gray-100 max-h-[450px] overflow-y-auto">
        {questions.map((q) => (
          <div
            key={q.id}
            className="py-4 flex items-start"
            data-id={`qa-item-${q.id}`}
          >
            <img
              src={q.avatar}
              alt={q.name}
              className="w-10 h-10 rounded-full mr-4 object-cover"
              data-id={`qa-avatar-${q.id}`}
            />
            <div className="flex-1">
              <div className="flex items-center text-sm text-gray-600">
                <span
                  className="font-medium text-gray-900 mr-2"
                  data-id={`qa-name-${q.id}`}
                >
                  {q.name}
                </span>
                <span
                  className="text-gray-400"
                  data-id={`qa-date-${q.id}`}
                >
                  {q.date}
                </span>
              </div>
              <p
                className="text-gray-700 mt-1 text-sm"
                data-id={`qa-text-${q.id}`}
              >
                {q.text}
              </p>
              <button
                className="mt-1 text-sm font-medium text-purple-600 hover:underline"
                data-id={`qa-readmore-${q.id}`}
              >
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QASection;
