import React from "react";
import { FileText, Plus } from "lucide-react";

/**
 * NotesSection
 * - Shows an empty state for notes
 * - Responsive and accessible
 */
const NotesSection = () => {
  return (
    <div className="bg-white rounded-lg p-6 sm:p-8 shadow-sm flex flex-col items-center justify-center text-center min-h-[280px]">
      {/* Icon circle */}
      <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mb-4">
        <FileText className="w-8 h-8 text-purple-600" />
      </div>

      {/* Title */}
      <h2 className="text-xl font-semibold text-gray-800 mb-2">Notes</h2>

      {/* Description */}
      <p className="text-gray-500 max-w-md mb-6 text-sm sm:text-base">
        You don’t have any notes yet. Create your own notes here to keep track
        of important points while studying.
      </p>

      {/* Action button */}
      <button
        type="button"
        className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Note
      </button>
    </div>
  );
};

export default NotesSection;
