import React from "react";
import { useNavigate } from "react-router-dom";
import { Clock, Users, Star } from "lucide-react";

const Courses = () => {
  const navigate = useNavigate();

  const courses = [
    {
      id: 1,
      title: "Machine Learning – Master's Course",
      instructor: "Professor Aristor, Stanford University",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=240&fit=crop",
      rating: 4.5,
      students: 14500,
      duration: "6+ Months",
      flag: "https://flagcdn.com/w20/us.png",
    },
    {
      id: 2,
      title: "Deep Learning Fundamentals",
      instructor: "Dr. Sarah Johnson, MIT",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=240&fit=crop",
      rating: 4.7,
      students: 12300,
      duration: "4 Months",
      flag: "https://flagcdn.com/w20/us.png",
    },
    {
      id: 3,
      title: "Data Science Bootcamp",
      instructor: "Prof. Michael Chen, Harvard",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=240&fit=crop",
      rating: 4.6,
      students: 18200,
      duration: "8 Months",
      flag: "https://flagcdn.com/w20/us.png",
    },
  ];

  const handleCourseClick = (courseId) => {
    navigate(`/course/${courseId}`);
  };

  return (
    <div className="p-4 sm:p-6">
      {/* Header */}
      <div className="mb-6 sm:mb-8 text-center sm:text-left">
        <h1
          className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2"
          data-id="courses-title"
        >
          My Courses
        </h1>
        <p
          className="text-gray-600 text-sm sm:text-base"
          data-id="courses-subtitle"
        >
          Continue your learning journey with these enrolled courses.
        </p>
      </div>

      {/* Courses grid */}
      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            onClick={() => handleCourseClick(course.id)}
            className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
            data-id={`course-card-${course.id}`}
          >
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-40 sm:h-48 object-cover"
              data-id={`course-image-${course.id}`}
            />
            <div className="p-4 sm:p-6">
              <h3
                className="text-base sm:text-lg font-semibold text-gray-900 mb-1 sm:mb-2 line-clamp-2"
                data-id={`course-title-${course.id}`}
              >
                {course.title}
              </h3>

              <div className="flex items-center mb-2 sm:mb-3">
                <img
                  src={course.flag}
                  alt="Flag"
                  className="w-4 h-4 mr-2 flex-shrink-0"
                />
                <p
                  className="text-xs sm:text-sm text-gray-600 truncate"
                  data-id={`course-instructor-${course.id}`}
                >
                  {course.instructor}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4">
                <div className="flex items-center">
                  <Star className="w-4 h-4 text-yellow-500 mr-1" />
                  <span data-id={`course-rating-${course.id}`}>
                    {course.rating}/5
                  </span>
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  <span data-id={`course-students-${course.id}`}>
                    {course.students.toLocaleString()}+
                  </span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  <span data-id={`course-duration-${course.id}`}>
                    {course.duration}
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-purple-600 h-2 rounded-full"
                  style={{ width: "45%" }}
                ></div>
              </div>
              <p
                className="text-[10px] sm:text-xs text-gray-500 mt-1"
                data-id={`course-progress-${course.id}`}
              >
                45% Complete
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
