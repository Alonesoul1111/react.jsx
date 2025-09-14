import React from "react";
import { Star, GraduationCap, Clock, MapPin, User, Target } from "lucide-react";

/**
 * OverviewSection
 * - Displays key details of the current course
 * - Responsive grid layout
 */
const OverviewSection = () => {
  const items = [
    {
      id: "ratings",
      label: "Ratings",
      value: "4.5 / 5",
      icon: Star,
      bg: "bg-yellow-100",
      color: "text-yellow-600",
    },
    {
      id: "students",
      label: "Enrolled Students",
      value: "14,500",
      icon: GraduationCap,
      bg: "bg-purple-100",
      color: "text-purple-600",
    },
    {
      id: "duration",
      label: "Course Duration",
      value: "6 Months",
      icon: Clock,
      bg: "bg-purple-100",
      color: "text-purple-600",
    },
    {
      id: "location",
      label: "Location",
      value: "Stanford University, New Jersey",
      icon: MapPin,
      bg: "bg-purple-100",
      color: "text-purple-600",
    },
    {
      id: "instructor",
      label: "Instructor",
      value: "Dr. Jarwais Mathew",
      icon: User,
      bg: "bg-purple-100",
      color: "text-purple-600",
    },
    {
      id: "act",
      label: "ACT Range",
      value: "34–36",
      icon: Target,
      bg: "bg-purple-100",
      color: "text-purple-600",
    },
  ];

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      {/* Header */}
      <h2
        className="text-lg font-semibold mb-1"
        data-id="overview-title"
      >
        Deep Learning Language Model – Machine Learning Course
      </h2>
      <p
        className="text-gray-600 mb-6 text-sm"
        data-id="overview-subtitle"
      >
        View all the basic details regarding the ongoing course.
      </p>

      {/* Items grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(({ id, label, value, icon: Icon, bg, color }) => (
          <div
            key={id}
            className="flex items-center"
            data-id={`overview-${id}`}
          >
            <div className={`${bg} p-3 rounded-lg mr-3`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <div>
              <p className="text-sm text-gray-500">{label}</p>
              <p className="font-semibold text-gray-900">{value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OverviewSection;
