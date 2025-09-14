import React, { useState } from "react";

const AnnouncementsSection = () => {
  const announcements = [
    {
      id: 1,
      name: "Lana Steiner",
      date: "21 days ago",
      role: "Posted as announcements",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      content:
        "This is going to be the placeholder for the announcement which will be posted by the instructor of the course. This is going to be the placeholder for the announcement which will be posted by the instructor of the course. This is going to be the placeholder for the announcement which will be posted by the instructor of the course.",
    },
    {
      id: 2,
      name: "Lana Steiner",
      date: "21 days ago",
      role: "Posted as announcements",
      avatar: "https://randomuser.me/api/portraits/women/45.jpg",
      content:
        "This is going to be the placeholder for the announcement which will be posted by the instructor of the course. This is going to be the placeholder for the announcement which will be posted by the instructor of the course. This is going to be the placeholder for the announcement which will be posted by the instructor of the course.",
    },
  ];

  const [expanded, setExpanded] = useState({});

  const toggleExpand = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Announcements
        </h2>
        <p className="text-gray-600 text-sm">
          View all the announcements which have been shared by the instructor.
        </p>
      </div>

      <div className="space-y-6">
        {announcements.map((item, index) => {
          const isLong = item.content.length > 160;
          const isOpen = expanded[item.id];

          return (
            <div
              key={item.id}
              className={`flex pb-6 ${
                index !== announcements.length - 1 ? "border-b" : ""
              }`}
            >
              {/* Avatar */}
              <img
                src={item.avatar}
                alt={`${item.name} avatar`}
                className="w-12 h-12 rounded-full object-cover mr-4"
              />

              {/* Text */}
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">{item.name}</p>
                    <p className="text-sm text-purple-600">{item.role}</p>
                  </div>
                  <span className="text-xs text-gray-500 mt-1 sm:mt-0">
                    {item.date}
                  </span>
                </div>

                <p className="mt-3 text-gray-700 text-sm leading-relaxed">
                  {isLong && !isOpen
                    ? `${item.content.slice(0, 160)}...`
                    : item.content}
                </p>

                {isLong && (
                  <button
                    onClick={() => toggleExpand(item.id)}
                    className="mt-2 text-sm text-purple-600 hover:underline focus:outline-none"
                  >
                    {isOpen ? "Show less" : "Read more"}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AnnouncementsSection;
