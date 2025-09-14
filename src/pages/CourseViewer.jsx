import React, { useState } from "react";
import {
  ArrowLeft,
  Download,
  Play,
  Clock,
  MessageSquare,
  FileText,
  Bell,
  StarHalf,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// ✅ Import tab components
import OverviewSection from "../components/OverviewSection";
import QASection from "../components/QASection";
import NotesSection from "../components/NotesSection";
import AnnouncementsSection from "../components/AnnouncementsSection";
import ReviewsSection from "../components/ReviewsSection";
import ResourcesSection from "../components/ResourcesSection";

const CourseViewer = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Overview");

  const courseContent = [
    { id: 1, title: "Class 01", duration: "35 mins", completed: true },
    { id: 2, title: "Class 02", duration: "35 mins", completed: true },
    { id: 3, title: "Help Guides", duration: "35 mins", completed: true },
    { id: 4, title: "Class 03", duration: "50 mins", current: true },
    { id: 5, title: "Class 04", duration: "35 mins" },
    { id: 6, title: "Short Test", duration: "35 mins" },
  ];

  const tabs = [
    { id: "Overview", icon: FileText },
    { id: "Q&A", icon: MessageSquare },
    { id: "Notes", icon: FileText },
    { id: "Announcements", icon: Bell },
    { id: "Reviews", icon: StarHalf },
    { id: "Resources", icon: Download },
  ];

  // ✅ Map tab IDs to components
  const tabComponents = {
    Overview: OverviewSection,
    "Q&A": QASection,
    Notes: NotesSection,
    Announcements: AnnouncementsSection,
    Reviews: ReviewsSection,
    Resources: ResourcesSection,
  };

  const renderTabContent = () => {
    const Selected = tabComponents[activeTab];
    return Selected ? <Selected /> : <div>Content for {activeTab}</div>;
  };

  return (
    <div className="flex h-full">
      <div className="flex-1 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <button
              onClick={() => navigate("/courses")}
              className="mr-4 p-2 hover:bg-gray-100 rounded-lg"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Machine Learning - Master&apos;s Course
              </h1>
              <div className="flex items-center mt-1 text-gray-600">
                {/* ✅ Flag is now circular */}
                <img
                  src="https://flagcdn.com/w20/us.png"
                  alt="US Flag"
                  className="w-5 h-5 mr-2 rounded-full"
                />
                <span className="text-sm">
                  By Professor Aristor, Stanford University
                </span>
              </div>
            </div>
          </div>

          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 flex items-center">
            <Download className="w-4 h-4 mr-2" />
            Download Resource
          </button>
        </div>

        {/* Video & Sidebar */}
        <div className="flex gap-6 mb-6">
          <div className="flex-1">
            <div className="bg-black rounded-lg relative overflow-hidden h-[480px]">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=450&fit=crop"
                alt="Course Video"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                <button className="bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-4">
                  <Play className="w-8 h-8 text-gray-800 ml-1" />
                </button>
              </div>
            </div>
          </div>

          <div className="w-80">
            <div className="bg-white rounded-lg shadow-sm p-4 h-[480px] overflow-y-auto">
              <h3 className="text-lg font-semibold mb-4">Course Content</h3>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-200"></div>
                <div className="space-y-6">
                  {courseContent.map((item) => (
                    <div key={item.id} className="relative flex items-start">
                      <div
                        className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full border-2
                          ${
                            item.completed
                              ? "bg-purple-50 border-purple-500 text-purple-600"
                              : item.current
                              ? "border-purple-500 bg-white text-purple-600"
                              : "border-gray-300 bg-white text-gray-300"
                          }`}
                      >
                        {item.completed && (
                          <svg
                            className="w-3 h-3"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        )}
                      </div>
                      <div className="ml-6">
                        <p
                          className={`text-sm font-medium ${
                            item.current
                              ? "text-purple-700"
                              : item.completed
                              ? "text-gray-800"
                              : "text-gray-500"
                          }`}
                        >
                          {item.title}
                        </p>
                        <div className="flex items-center text-gray-400 text-xs mt-1">
                          <Clock className="w-4 h-4 mr-1" />
                          <span>{item.duration}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-6">
          <div className="w-64 bg-white rounded-lg p-4 shadow-sm">
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full py-3 px-4 text-left text-sm font-medium rounded-md flex items-center ${
                      activeTab === tab.id
                        ? "bg-purple-100 text-purple-700"
                        : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="w-4 h-4 mr-3" />
                    {tab.id}
                  </button>
                );
              })}
            </nav>
          </div>
          <div className="flex-1">{renderTabContent()}</div>
        </div>
      </div>
    </div>
  );
};

export default CourseViewer;
