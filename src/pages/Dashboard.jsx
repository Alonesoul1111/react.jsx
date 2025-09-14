import React from "react";
import { BookOpen, Users, Award, TrendingUp } from "lucide-react";

const Dashboard = () => {
  const stats = [
    { label: "Total Courses", value: "12", icon: BookOpen, color: "blue" },
    { label: "Students", value: "1,247", icon: Users, color: "green" },
    { label: "Certificates", value: "23", icon: Award, color: "purple" },
    { label: "Growth", value: "+15%", icon: TrendingUp, color: "orange" },
  ];

  return (
    <div className="p-4 sm:p-6">
      {/* Header */}
      <div className="mb-6 sm:mb-8 text-center sm:text-left">
        <h1
          className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2"
          data-id="dashboard-title"
        >
          Welcome back, Olivia!
        </h1>
        <p className="text-gray-600 text-sm sm:text-base" data-id="dashboard-subtitle">
          Here's what's happening with your learning journey today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border border-gray-200 flex items-center"
            >
              <div
                className={`p-3 rounded-lg mr-4 bg-${stat.color}-100 flex-shrink-0`}
              >
                <Icon className={`w-6 h-6 text-${stat.color}-600`} />
              </div>
              <div>
                <p
                  className="text-xs sm:text-sm text-gray-500"
                  data-id={`stat-label-${index}`}
                >
                  {stat.label}
                </p>
                <p
                  className="text-xl sm:text-2xl font-bold text-gray-900"
                  data-id={`stat-value-${index}`}
                >
                  {stat.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
        <h2
          className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4"
          data-id="recent-activity-title"
        >
          Recent Activity
        </h2>

        <div className="space-y-3 sm:space-y-4">
          <div className="flex items-center p-3 sm:p-4 bg-gray-50 rounded-lg">
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-blue-500 rounded-full flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div>
              <p
                className="font-medium text-gray-900 text-sm sm:text-base"
                data-id="activity-1-title"
              >
                Completed "Introduction to Machine Learning"
              </p>
              <p
                className="text-xs sm:text-sm text-gray-500"
                data-id="activity-1-time"
              >
                2 hours ago
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
