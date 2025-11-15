
'use client';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useState } from 'react';

export default function Reviews() {
  const [activeTab, setActiveTab] = useState('books');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 5,
    title: '',
    comment: '',
    type: 'book'
  });

  const bookReviews = [
    {
      id: 1,
      bookTitle: 'Data Structures and Algorithms',
      author: 'Thomas H. Cormen',
      reviewer: 'Rahul Sharma',
      rating: 5,
      date: '2024-01-20',
      title: 'Excellent condition and fast delivery',
      comment: 'The book was in perfect condition as described. The seller was very responsive and shipped it quickly. Highly recommended!',
      verified: true,
      helpful: 12
    },
    {
      id: 2,
      bookTitle: 'Operating System Concepts',
      author: 'Abraham Silberschatz',
      reviewer: 'Priya Patel',
      rating: 4,
      date: '2024-01-18',
      title: 'Good book, minor wear',
      comment: 'The book content is great and very helpful for studies. There were some minor marks on pages but overall good value for money.',
      verified: true,
      helpful: 8
    }
  ];

  const sellerReviews = [
    {
      id: 1,
      sellerName: 'Amit Kumar',
      reviewer: 'Sarah Johnson',
      rating: 5,
      date: '2024-01-22',
      title: 'Outstanding seller!',
      comment: 'Very professional and honest about book conditions. Quick responses to messages and fast shipping. Will buy again!',
      verified: true,
      helpful: 15,
      totalSales: 47
    },
    {
      id: 2,
      sellerName: 'Neha Gupta',
      reviewer: 'Michael Chen',
      rating: 4,
      date: '2024-01-19',
      title: 'Good experience overall',
      comment: 'Books were as described and reasonably priced. Packaging could be better but no damage to books. Good communication.',
      verified: true,
      helpful: 6,
      totalSales: 23
    }
  ];

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Review submitted:', newReview);
    setShowReviewForm(false);
    setNewReview({ rating: 5, title: '', comment: '', type: 'book' });
  };

  const renderStars = (rating: number, size = 'text-sm') => {
    return (
      <div className={`flex items-center space-x-1 ${size}`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <i
            key={star}
            className={`ri-star-${star <= rating ? 'fill' : 'line'} ${
              star <= rating ? 'text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Reviews & Ratings</h1>
          <p className="text-gray-600">Share your experience and help other students make informed decisions.</p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6">
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
            <button
              onClick={() => setActiveTab('books')}
              className={`px-6 py-2 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'books'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Book Reviews
            </button>
            <button
              onClick={() => setActiveTab('sellers')}
              className={`px-6 py-2 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'sellers'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Seller Reviews
            </button>
          </div>
        </div>

        {/* Write Review Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 cursor-pointer whitespace-nowrap"
          >
            <i className="ri-star-line"></i>
            <span>Write a Review</span>
          </button>
        </div>

        {/* Review Form */}
        {showReviewForm && (
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Write Your Review</h2>
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Review Type</label>
                <div className="flex space-x-4">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="type"
                      value="book"
                      checked={newReview.type === 'book'}
                      onChange={(e) => setNewReview({ ...newReview, type: e.target.value })}
                      className="mr-2 cursor-pointer"
                    />
                    Book Review
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="type"
                      value="seller"
                      checked={newReview.type === 'seller'}
                      onChange={(e) => setNewReview({ ...newReview, type: e.target.value })}
                      className="mr-2 cursor-pointer"
                    />
                    Seller Review
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewReview({ ...newReview, rating: star })}
                      className={`text-2xl cursor-pointer ${
                        star <= newReview.rating ? 'text-yellow-400' : 'text-gray-300'
                      }`}
                    >
                      <i className={`ri-star-${star <= newReview.rating ? 'fill' : 'line'}`} />
                    </button>
                  ))}
                  <span className="ml-2 text-sm text-gray-600">({newReview.rating} star{newReview.rating !== 1 ? 's' : ''})</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Review Title</label>
                <input
                  type="text"
                  required
                  value={newReview.title}
                  onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Give your review a title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Review</label>
                <textarea
                  required
                  rows={4}
                  maxLength={500}
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Share your experience..."
                />
                <div className="text-xs text-gray-500 mt-1">{newReview.comment.length}/500 characters</div>
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Submit Review
                </button>
                <button
                  type="button"
                  onClick={() => setShowReviewForm(false)}
                  className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Reviews Content */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="px-6 py-4 border-b">
            <h2 className="text-xl font-semibold text-gray-900">
              {activeTab === 'books' ? 'Book Reviews' : 'Seller Reviews'}
            </h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {activeTab === 'books' ? (
              bookReviews.map((review) => (
                <div key={review.id} className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                      <i className="ri-user-line text-gray-600"></i>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h3 className="font-medium text-gray-900">{review.bookTitle}</h3>
                          <p className="text-sm text-gray-600">by {review.author}</p>
                        </div>
                        <div className="text-right">
                          {renderStars(review.rating)}
                          <p className="text-xs text-gray-500 mt-1">{review.date}</p>
                        </div>
                      </div>
                      
                      <div className="mb-2">
                        <h4 className="font-medium text-gray-900">{review.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{review.comment}</p>
                      </div>
                      
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center space-x-4">
                          <span className="flex items-center space-x-1">
                            <i className="ri-user-line"></i>
                            <span>{review.reviewer}</span>
                          </span>
                          {review.verified && (
                            <span className="flex items-center space-x-1 text-green-600">
                              <i className="ri-verified-badge-line"></i>
                              <span>Verified Purchase</span>
                            </span>
                          )}
                        </div>
                        <button className="flex items-center space-x-1 hover:text-blue-600 cursor-pointer">
                          <i className="ri-thumb-up-line"></i>
                          <span>Helpful ({review.helpful})</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              sellerReviews.map((review) => (
                <div key={review.id} className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                      <i className="ri-store-line text-gray-600"></i>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h3 className="font-medium text-gray-900">{review.sellerName}</h3>
                          <p className="text-sm text-gray-600">{review.totalSales} total sales</p>
                        </div>
                        <div className="text-right">
                          {renderStars(review.rating)}
                          <p className="text-xs text-gray-500 mt-1">{review.date}</p>
                        </div>
                      </div>
                      
                      <div className="mb-2">
                        <h4 className="font-medium text-gray-900">{review.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{review.comment}</p>
                      </div>
                      
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center space-x-4">
                          <span className="flex items-center space-x-1">
                            <i className="ri-user-line"></i>
                            <span>{review.reviewer}</span>
                          </span>
                          {review.verified && (
                            <span className="flex items-center space-x-1 text-green-600">
                              <i className="ri-verified-badge-line"></i>
                              <span>Verified Purchase</span>
                            </span>
                          )}
                        </div>
                        <button className="flex items-center space-x-1 hover:text-blue-600 cursor-pointer">
                          <i className="ri-thumb-up-line"></i>
                          <span>Helpful ({review.helpful})</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Review Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-6 border">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">4.8</div>
              {renderStars(5, 'text-lg')}
              <p className="text-sm text-gray-600 mt-2">Average Rating</p>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-6 border">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">1,247</div>
              <p className="text-sm text-gray-600">Total Reviews</p>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-6 border">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">96%</div>
              <p className="text-sm text-gray-600">Positive Reviews</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
