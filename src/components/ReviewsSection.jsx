import React from "react";
import { Star } from "lucide-react";

/**
 * ReviewsSection
 * - Displays student reviews with star ratings.
 */
const ReviewsSection = () => {
  const reviews = [
    {
      id: 1,
      name: "Lana Steiner",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      date: "7 days ago",
      rating: 4,
      text: "This is going to be the placeholder for the review given by the past students.",
    },
    {
      id: 2,
      name: "Lana Steiner",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      date: "7 days ago",
      rating: 4,
      text: "This is going to be the placeholder for the review given by the past students.",
    },
    {
      id: 3,
      name: "Lana Steiner",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      date: "7 days ago",
      rating: 4,
      text: "This is going to be the placeholder for the review given by the past students.",
    },
  ];

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm" data-id="reviews-section">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900" data-id="reviews-title">
          Reviews
        </h2>
        <p className="text-gray-600 text-sm" data-id="reviews-subtitle">
          View all the reviews shared by past students.
        </p>
      </div>

      <div className="space-y-6">
        {reviews.map((review) => (
          <div key={review.id} className="flex" data-id={`review-card-${review.id}`}>
            {/* Avatar */}
            <img
              src={review.avatar}
              alt={`${review.name}'s avatar`}
              className="w-12 h-12 rounded-full object-cover mr-4"
              data-id={`review-avatar-${review.id}`}
            />

            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <p
                  className="font-semibold text-gray-900"
                  data-id={`review-name-${review.id}`}
                >
                  {review.name}
                </p>
                <span
                  className="text-xs text-gray-500 mt-1 sm:mt-0"
                  data-id={`review-date-${review.id}`}
                >
                  {review.date}
                </span>
              </div>

              {/* Stars */}
              <div className="flex items-center mt-1" data-id={`review-rating-${review.id}`}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${
                      star <= review.rating
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-gray-300"
                    }`}
                    aria-hidden="true"
                  />
                ))}
                <span className="sr-only">{review.rating} out of 5 stars</span>
              </div>

              <p
                className="mt-3 text-gray-700 text-sm leading-relaxed"
                data-id={`review-text-${review.id}`}
              >
                {review.text}
              </p>

              <button
                type="button"
                className="mt-2 text-sm font-medium text-purple-600 hover:underline"
                data-id={`review-readmore-${review.id}`}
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

export default ReviewsSection;
