import React from "react";
import { Download, Check, FileText } from "lucide-react";

/**
 * ResourcesSection
 * - Displays downloadable resources (e.g., assignments, files)
 * - Includes a "Download All" button
 */
const ResourcesSection = () => {
  const resources = [
    { id: 1, title: "Weekly Assignment_01", size: "200 KB", status: "100% uploaded" },
    { id: 2, title: "Weekly Assignment_02", size: "200 KB", status: "100% uploaded" },
    { id: 3, title: "Weekly Assignment_03", size: "200 KB", status: "100% uploaded" },
    { id: 4, title: "Weekly Assignment_04", size: "200 KB", status: "100% uploaded" },
  ];

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm" data-id="resources-section">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-900" data-id="resources-title">
            Resources
          </h2>
          <p className="text-gray-600 text-sm" data-id="resources-subtitle">
            View all the resources associated with this course.
          </p>
        </div>

        <button
          type="button"
          className="flex items-center bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 px-4 py-2 rounded-lg font-medium text-sm transition-colors"
          aria-label="Download all resources"
          data-id="resources-download-all"
        >
          <Download className="w-4 h-4 mr-2" />
          Download All
        </button>
      </div>

      {/* Resources grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resources.map((res) => (
          <div
            key={res.id}
            className="flex items-center justify-between border border-purple-200 rounded-lg p-4 hover:shadow-sm transition-shadow"
            data-id={`resource-card-${res.id}`}
          >
            <div className="flex items-center">
              <div
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-purple-50 text-purple-600 mr-3"
                data-id={`resource-icon-${res.id}`}
              >
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <p
                  className="font-medium text-gray-800 text-sm"
                  data-id={`resource-title-${res.id}`}
                >
                  {res.title}
                </p>
                <p className="text-xs text-gray-500" data-id={`resource-meta-${res.id}`}>
                  {res.size} – {res.status}
                </p>
              </div>
            </div>

            {/* ✅ Status indicator */}
            <div
              className="flex items-center justify-center w-6 h-6 rounded-full bg-purple-600 text-white"
              data-id={`resource-status-${res.id}`}
            >
              <Check className="w-4 h-4" strokeWidth={3} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResourcesSection;
