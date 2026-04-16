'use client';

import Head from 'next/head';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '@/hook/useAuth';

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';

type ReviewType = 'book' | 'seller';

interface BaseReview {
  _id: string;
  type: ReviewType;
  rating: number;
  title: string;
  comment: string;
  reviewerName?: string;
  helpfulCount: number;
  verified?: boolean;
  createdAt?: string;
}

interface BookReview extends BaseReview {
  bookTitle?: string;
  bookAuthor?: string;
}

interface SellerReview extends BaseReview {
  sellerName?: string;
}

interface BookOption {
  _id: string;
  title: string;
  author?: string;
}

export default function Reviews() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<ReviewType>('book');

  const [bookReviews, setBookReviews] = useState<BookReview[]>([]);
  const [sellerReviews, setSellerReviews] = useState<SellerReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 5,
    title: '',
    comment: '',
    type: 'book' as ReviewType,
    bookId: '',
    sellerName: '',
  });

  const [bookOptions, setBookOptions] = useState<BookOption[]>([]);

  // --------- Load reviews + book list ----------
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError(null);

        const [booksRes, sellersRes, booksListRes] = await Promise.all([
          fetch(`${BACKEND_URL}/api/v1/reviews/books`),
          fetch(`${BACKEND_URL}/api/v1/reviews/sellers`),
          fetch(`${BACKEND_URL}/api/v1/book/`),
        ]);

        if (!booksRes.ok || !sellersRes.ok || !booksListRes.ok) {
          throw new Error('Failed to load reviews');
        }

        const booksJson = await booksRes.json();
        const sellersJson = await sellersRes.json();
        const booksListJson = await booksListRes.json();

        setBookReviews(booksJson.data || []);
        setSellerReviews(sellersJson.data || []);

        const arr: any[] = Array.isArray(booksListJson)
          ? booksListJson
          : booksListJson.books || [];

        setBookOptions(
          arr.map((b) => ({
            _id: String(b._id),
            title: b.title || 'Untitled book',
            author: b.author,
          }))
        );
      } catch (err) {
        console.error('Reviews load error:', err);
        setError('Something went wrong while loading reviews.');
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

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

  const formatDate = (value?: string) => {
    if (!value) return '';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const handleOpenForm = () => {
    if (!user) {
      // login required for writing review
      window.location.href = '/login?redirect=/reviews';
      return;
    }
    setShowReviewForm((v) => !v);
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert('Please login to submit a review.');
      return;
    }

    try {
      setSubmitting(true);
      setError(null);

      const userId =
        (user as any)._id || (user as any).id || (user as any).userId;

      const body: any = {
        type: newReview.type,
        rating: newReview.rating,
        title: newReview.title,
        comment: newReview.comment,
        userId,
      };

      if (newReview.type === 'book') {
        if (!newReview.bookId) {
          alert('Please select a book.');
          setSubmitting(false);
          return;
        }
        body.bookId = newReview.bookId;
      } else {
        if (!newReview.sellerName.trim()) {
          alert('Please enter seller name.');
          setSubmitting(false);
          return;
        }
        body.sellerName = newReview.sellerName.trim();
      }

      const res = await fetch(`${BACKEND_URL}/api/v1/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => null);
        const msg = errJson?.message || 'Failed to submit review.';
        throw new Error(msg);
      }

      const json = await res.json();
      const created = json.data as BookReview | SellerReview;

      if (created.type === 'book') {
        setBookReviews((prev) => [created as BookReview, ...prev]);
      } else {
        setSellerReviews((prev) => [created as SellerReview, ...prev]);
      }

      setShowReviewForm(false);
      setNewReview({
        rating: 5,
        title: '',
        comment: '',
        type: 'book',
        bookId: '',
        sellerName: '',
      });

      alert('Thank you! Your review has been submitted.');
    } catch (err: any) {
      console.error('Submit review error:', err);
      setError(err.message || 'Could not submit review.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleMarkHelpful = async (id: string, type: ReviewType) => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/v1/reviews/${id}/helpful`, {
        method: 'POST',
      });
      if (!res.ok) return;

      const json = await res.json();
      const updated = json.data as BookReview | SellerReview;

      if (type === 'book') {
        setBookReviews((prev) =>
          prev.map((r) => (r._id === updated._id ? (updated as BookReview) : r))
        );
      } else {
        setSellerReviews((prev) =>
          prev.map((r) =>
            r._id === updated._id ? (updated as SellerReview) : r
          )
        );
      }
    } catch (err) {
      console.error('Mark helpful error:', err);
    }
  };

  // Stats (simple, client side)
  const allReviews: BaseReview[] = useMemo(
    () => [...bookReviews, ...sellerReviews],
    [bookReviews, sellerReviews]
  );

  const stats = useMemo(() => {
    if (!allReviews.length) {
      return { avg: 0, total: 0, positivePercent: 0 };
    }
    const total = allReviews.length;
    const sum = allReviews.reduce((acc, r) => acc + r.rating, 0);
    const avg = Math.round((sum / total) * 10) / 10;
    const positive =
      allReviews.filter((r) => r.rating >= 4).length / total * 100;
    return {
      avg,
      total,
      positivePercent: Math.round(positive),
    };
  }, [allReviews]);

  const reviewsToRender =
    activeTab === 'book' ? bookReviews : sellerReviews;

  return (
    <>
      <Head>
        <title>Reviews | BookHub</title>
      </Head>
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Reviews &amp; Ratings
          </h1>
          <p className="text-gray-600">
            Share your experience and help other students make informed
            decisions.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6">
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
            <button
              onClick={() => setActiveTab('book')}
              className={`px-6 py-2 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'book'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Book Reviews
            </button>
            <button
              onClick={() => setActiveTab('seller')}
              className={`px-6 py-2 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'seller'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Seller Reviews
            </button>
          </div>
        </div>

        {/* Write Review Button */}
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={handleOpenForm}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 cursor-pointer whitespace-nowrap"
          >
            <i className="ri-star-line"></i>
            <span>Write a Review</span>
          </button>
          {!user && (
            <p className="text-xs text-gray-500">
              You need to sign in to submit a review. Viewing is open for
              everyone.
            </p>
          )}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-md px-4 py-3 mb-4">
            {error}
          </div>
        )}

        {/* Review Form */}
        {showReviewForm && (
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Write Your Review
            </h2>
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Review Type
                </label>
                <div className="flex space-x-4">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="type"
                      value="book"
                      checked={newReview.type === 'book'}
                      onChange={(e) =>
                        setNewReview((prev) => ({
                          ...prev,
                          type: e.target.value as ReviewType,
                        }))
                      }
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
                      onChange={(e) =>
                        setNewReview((prev) => ({
                          ...prev,
                          type: e.target.value as ReviewType,
                        }))
                      }
                      className="mr-2 cursor-pointer"
                    />
                    Seller Review
                  </label>
                </div>
              </div>

              {/* Book select / seller name */}
              {newReview.type === 'book' ? (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Book
                  </label>
                  <select
                    value={newReview.bookId}
                    onChange={(e) =>
                      setNewReview((prev) => ({
                        ...prev,
                        bookId: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Choose a book…</option>
                    {bookOptions.map((b) => (
                      <option key={b._id} value={b._id}>
                        {b.title}
                        {b.author ? ` – ${b.author}` : ''}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Seller Name
                  </label>
                  <input
                    type="text"
                    value={newReview.sellerName}
                    onChange={(e) =>
                      setNewReview((prev) => ({
                        ...prev,
                        sellerName: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Seller full name"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rating
                </label>
                <div className="flex space-x-2 items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() =>
                        setNewReview((prev) => ({ ...prev, rating: star }))
                      }
                      className={`text-2xl cursor-pointer ${
                        star <= newReview.rating
                          ? 'text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    >
                      <i
                        className={`ri-star-${
                          star <= newReview.rating ? 'fill' : 'line'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-sm text-gray-600">
                    ({newReview.rating} star
                    {newReview.rating !== 1 ? 's' : ''})
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Review Title
                </label>
                <input
                  type="text"
                  required
                  value={newReview.title}
                  onChange={(e) =>
                    setNewReview((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Give your review a title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Review
                </label>
                <textarea
                  required
                  rows={4}
                  maxLength={500}
                  value={newReview.comment}
                  onChange={(e) =>
                    setNewReview((prev) => ({
                      ...prev,
                      comment: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Share your experience..."
                />
                <div className="text-xs text-gray-500 mt-1">
                  {newReview.comment.length}/500 characters
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Submitting…' : 'Submit Review'}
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
              {activeTab === 'book' ? 'Book Reviews' : 'Seller Reviews'}
            </h2>
          </div>

          {loading ? (
            <div className="p-6 text-center text-gray-500 text-sm">
              Loading reviews…
            </div>
          ) : reviewsToRender.length === 0 ? (
            <div className="p-6 text-center text-gray-500 text-sm">
              No reviews yet. Be the first one to write a review.
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {activeTab === 'book'
                ? (bookReviews as BookReview[]).map((review) => (
                    <div key={review._id} className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                          <i className="ri-user-line text-gray-600"></i>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h3 className="font-medium text-gray-900">
                                {review.bookTitle || 'Book'}
                              </h3>
                              {review.bookAuthor && (
                                <p className="text-sm text-gray-600">
                                  by {review.bookAuthor}
                                </p>
                              )}
                            </div>
                            <div className="text-right">
                              {renderStars(review.rating)}
                              <p className="text-xs text-gray-500 mt-1">
                                {formatDate(review.createdAt)}
                              </p>
                            </div>
                          </div>

                          <div className="mb-2">
                            {review.title && (
                              <h4 className="font-medium text-gray-900">
                                {review.title}
                              </h4>
                            )}
                            <p className="text-sm text-gray-600 mt-1">
                              {review.comment}
                            </p>
                          </div>

                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <div className="flex items-center space-x-4">
                              <span className="flex items-center space-x-1">
                                <i className="ri-user-line"></i>
                                <span>
                                  {review.reviewerName || 'Student'}
                                </span>
                              </span>
                              {review.verified && (
                                <span className="flex items-center space-x-1 text-green-600">
                                  <i className="ri-verified-badge-line"></i>
                                  <span>Verified Purchase</span>
                                </span>
                              )}
                            </div>
                            <button
                              onClick={() =>
                                handleMarkHelpful(review._id, 'book')
                              }
                              className="flex items-center space-x-1 hover:text-blue-600 cursor-pointer"
                            >
                              <i className="ri-thumb-up-line"></i>
                              <span>
                                Helpful ({review.helpfulCount || 0})
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                : (sellerReviews as SellerReview[]).map((review) => (
                    <div key={review._id} className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                          <i className="ri-store-line text-gray-600"></i>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h3 className="font-medium text-gray-900">
                                {review.sellerName || 'Seller'}
                              </h3>
                            </div>
                            <div className="text-right">
                              {renderStars(review.rating)}
                              <p className="text-xs text-gray-500 mt-1">
                                {formatDate(review.createdAt)}
                              </p>
                            </div>
                          </div>

                          <div className="mb-2">
                            {review.title && (
                              <h4 className="font-medium text-gray-900">
                                {review.title}
                              </h4>
                            )}
                            <p className="text-sm text-gray-600 mt-1">
                              {review.comment}
                            </p>
                          </div>

                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <div className="flex items-center space-x-4">
                              <span className="flex items-center space-x-1">
                                <i className="ri-user-line"></i>
                                <span>
                                  {review.reviewerName || 'Student'}
                                </span>
                              </span>
                              {review.verified && (
                                <span className="flex items-center space-x-1 text-green-600">
                                  <i className="ri-verified-badge-line"></i>
                                  <span>Verified Purchase</span>
                                </span>
                              )}
                            </div>
                            <button
                              onClick={() =>
                                handleMarkHelpful(review._id, 'seller')
                              }
                              className="flex items-center space-x-1 hover:text-blue-600 cursor-pointer"
                            >
                              <i className="ri-thumb-up-line"></i>
                              <span>
                                Helpful ({review.helpfulCount || 0})
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
            </div>
          )}
        </div>

        {/* Review Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-6 border">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {stats.avg.toFixed(1)}
              </div>
              {renderStars(Math.round(stats.avg), 'text-lg')}
              <p className="text-sm text-gray-600 mt-2">Average Rating</p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 border">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {stats.total}
              </div>
              <p className="text-sm text-gray-600">Total Reviews</p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 border">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {stats.positivePercent}%
              </div>
              <p className="text-sm text-gray-600">Positive Reviews</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
