'use client';

import React, { useState, useEffect } from 'react';
// WhatsApp share handler
function handleWhatsAppShare(bookTitle: string, bookId: string) {
  const bookUrl = typeof window !== "undefined" ? encodeURIComponent(window.location.origin + "/books/" + bookId) : "";
  const message = `Check out this book: ${encodeURIComponent(bookTitle)}%0A${bookUrl}`;
  const whatsappUrl = `https://wa.me/?text=${message}`;
  window.open(whatsappUrl, "_blank");
}
import Head from 'next/head';
import { useRouter } from 'next/navigation';
import { Star, Filter, ChevronRight, BookOpen, X, SlidersHorizontal, Search } from 'lucide-react';
import Header from '@/components/Header';

interface Book {
  _id: string;
  title: string;
  author: string;
  isbn?: string;
  subject: string;
  course?: string;
  semester?: string | number;
  price: number;
  originalPrice: number;
  condition: string;
  conditionDetails?: string;
  description?: string;
  features?: string[];
  images: string[];
  status?: string;
  averageRating?: number;
  totalReviews?: number;
}

export default function BooksPage() {
  const router = useRouter();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({
    subject: [] as string[],
    condition: [] as string[],
    priceSort: 'default'
  });
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchBooks(1);
  }, [filters, search]);

  const fetchBooks = async (page: number) => {
    try {
      setLoading(true);
      
      // Build query parameters with filters
      const params = new URLSearchParams();
      params.append('page', page.toString());
      params.append('limit', '50');
      
      // Add search filter
      if (search.trim()) {
        params.append('search', search.trim());
      }
      
      // Add subject filter
      if (filters.subject.length > 0) {
        params.append('subject', filters.subject[0]); // Backend expects single value
      }
      
      // Add condition filter
      if (filters.condition.length > 0) {
        params.append('condition', filters.condition[0]); // Backend expects single value
      }
      
      // Add price sort
      if (filters.priceSort === 'low-high') {
        params.append('sortBy', 'price');
        params.append('order', 'asc');
      } else if (filters.priceSort === 'high-low') {
        params.append('sortBy', 'price');
        params.append('order', 'desc');
      }
      
      const response = await fetch(`http://localhost:5000/api/v1/book?${params.toString()}`);
      const data = await response.json();
      
      if (page === 1) {
        setBooks(Array.isArray(data.books) ? data.books : []);
      } else {
        setBooks(prev => [...prev, ...(Array.isArray(data.books) ? data.books : [])]);
      }
      
      setTotalPages(data.pagination?.pages || 1);
      setCurrentPage(page);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredBooks = () => {
    // Filters are now applied on the backend, so just return all loaded books
    return books;
  };

  const toggleFilter = (category: 'subject' | 'condition', value: string) => {
    setFilters(prev => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter(v => v !== value)
        : [...prev[category], value]
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      subject: [],
      condition: [],
      priceSort: 'default'
    });
    setSearch('');
  };

  // Add to cart function
  const addToCart = (book: Book) => {
    try {
      const raw = localStorage.getItem('cart') || '[]';
      const cart: Book[] = JSON.parse(raw);
      // Optionally prevent duplicates by id (uncomment next line if desired)
      // if (cart.find(item => item._id === book._id)) return alert('Book already in cart');
      cart.push(book);
      localStorage.setItem('cart', JSON.stringify(cart));
      // Simple user feedback
      // You can replace alert with a nicer toast in your app
      alert(`"${book.title}" added to cart`);
    } catch (err) {
      console.error('Failed to add to cart', err);
      alert('Could not add to cart. Check console for details.');
    }
  };

  const subjects = ['Engineering', 'Computer Science', 'Mathematics', 'Physics', 'Chemistry', 'Business', 'Medicine'];
  const conditions = ['New', 'Like New', 'Good', 'Fair'];
  const filteredBooks = getFilteredBooks();
  const activeFilterCount =
    filters.subject.length +
    filters.condition.length +
    (filters.priceSort !== 'default' ? 1 : 0) +
    (search.trim() ? 1 : 0);

  const FilterSidebar = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-700" />
          <h2 className="font-semibold text-lg">Filters</h2>
        </div>
        {activeFilterCount > 0 && (
          <button
            onClick={clearAllFilters}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Subject Filter */}
      <div>
        <h3 className="font-medium mb-3 text-gray-900">Subject</h3>
        <div className="space-y-2.5">
          {subjects.map(subject => (
            <label key={subject} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.subject.includes(subject)}
                onChange={() => toggleFilter('subject', subject)}
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700 group-hover:text-gray-900">{subject}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Condition Filter */}
      <div className="pt-6 border-t">
        <h3 className="font-medium mb-3 text-gray-900">Condition</h3>
        <div className="space-y-2.5">
          {conditions.map(condition => (
            <label key={condition} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.condition.includes(condition)}
                onChange={() => toggleFilter('condition', condition)}
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700 group-hover:text-gray-900">{condition}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Sort */}
      <div className="pt-6 border-t">
        <h3 className="font-medium mb-3 text-gray-900">Sort by Price</h3>
        <select
          value={filters.priceSort}
          onChange={(e) => setFilters(prev => ({ ...prev, priceSort: e.target.value }))}
          className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="default">Default</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </div>
    </div>
  );

  return (
    <>
      <Head>
        <title>Browse Books | BookHub</title>
      </Head>
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 truncate">Browse Books</h1>

              {/* Search input (page-local) */}
              <div className="ml-4 flex items-center bg-gray-100 rounded-lg px-3 py-2 w-full max-w-md">
                <Search className="w-4 h-4 text-gray-500" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search title, author, ISBN, subject or course"
                  className="ml-2 w-full bg-transparent outline-none text-sm text-gray-700 placeholder-gray-500"
                />
                {search.trim() !== '' && (
                  <button
                    onClick={() => setSearch('')}
                    className="ml-2 p-1 rounded hover:bg-gray-200"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4 text-gray-600" />
                  </button>
                )}
              </div>
            </div>

            {/* Mobile Filter Button (leave existing button JSX here) */}
            <button
              onClick={() => setShowMobileFilters(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200"
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span className="text-sm font-medium">Filters</span>
              {activeFilterCount > 0 && (
                <span className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        <div className="flex gap-6 lg:gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 xl:w-72 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
              <FilterSidebar />
            </div>
          </aside>

          {/* Mobile Filter Modal */}
          {showMobileFilters && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setShowMobileFilters(false)} />
              <div className="absolute right-0 top-0 h-full w-80 max-w-full bg-white shadow-xl overflow-y-auto">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold">Filters</h2>
                    <button
                      onClick={() => setShowMobileFilters(false)}
                      className="p-2 hover:bg-gray-100 rounded-lg"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <FilterSidebar />
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
                  >
                    Show {filteredBooks.length} Results
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-gray-600">
                  <span className="font-semibold text-gray-900">{filteredBooks.length}</span> books found
                </p>
              </div>

              {/* Active Filters Pills */}
              {activeFilterCount > 0 && (
                <div className="hidden md:flex items-center gap-2 flex-wrap">
                  {search.trim() !== '' && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 text-gray-900 rounded-full text-sm">
                      Search: {search}
                      <button onClick={() => setSearch('')} className="hover:bg-gray-200 rounded-full p-0.5 ml-2">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  )}
                  {filters.subject.map(sub => (
                    <span
                      key={sub}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm"
                    >
                      {sub}
                      <button
                        onClick={() => toggleFilter('subject', sub)}
                        className="hover:bg-blue-200 rounded-full p-0.5"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  ))}
                  {filters.condition.map(cond => (
                    <span
                      key={cond}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-sm"
                    >
                      {cond}
                      <button
                        onClick={() => toggleFilter('condition', cond)}
                        className="hover:bg-green-200 rounded-full p-0.5"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Loading State */}
            {loading ? (
              <div className="text-center py-16">
                <div className="inline-block w-12 h-12 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
                <p className="text-gray-600">Loading books...</p>
              </div>
            ) : filteredBooks.length === 0 ? (
              /* Empty State */
              <div className="text-center py-16 bg-white rounded-lg">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No books found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your filters</p>
                {activeFilterCount > 0 && (
                  <button
                    onClick={clearAllFilters}
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Clear all filters
                  </button>
                )}
              </div>
            ) : (
              /* Books Grid */
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
                  {filteredBooks.map((book, index) => (
                    <div
                      key={`${book._id}-${index}`}
                      className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group"
                    >
                      {/* Image */}
                      <div className="aspect-[3/4] bg-gray-100 relative overflow-hidden">
                        <img
                          src={
                            book.images && book.images.length > 0
                              ? book.images[0]
                              : "/images/book-placeholder.png"
                          }
                          alt={book.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {book.originalPrice > book.price && (
                          <span className="absolute top-3 right-3 bg-red-500 text-white px-2.5 py-1 rounded-lg text-xs font-bold shadow-lg">
                            {Math.round((1 - book.price / book.originalPrice) * 100)}% OFF
                          </span>
                        )}
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                          <span className="text-white text-xs font-medium bg-white/20 backdrop-blur-sm px-2 py-1 rounded">
                            {book.course ?? "B.Tech"} • Sem {book.semester ?? "-"}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-4">
                        <h3 className="font-semibold text-lg mb-1 line-clamp-2 text-gray-900 group-hover:text-blue-600 transition-colors">
                          {book.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-3">{book.author}</p>

                        {/* Rating */}
                        <div className="flex items-center gap-2 mb-3">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-semibold text-gray-900">
                              {book.averageRating ?? 0}
                            </span>
                          </div>
                          <span className="text-xs text-gray-500">
                            ({book.totalReviews ?? 0} reviews)
                          </span>
                        </div>

                        {/* Tags and Share Icon */}
                        <div className="flex items-center gap-2 mb-3 flex-wrap">
                          <span className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full font-medium">
                            {book.subject}
                          </span>
                          <span className="text-xs bg-green-50 text-green-700 px-2.5 py-1 rounded-full font-medium">
                            {book.condition}
                          </span>
                          <button
                            onClick={() => handleWhatsAppShare(book.title, book._id)}
                            className="ml-1 p-1 rounded-full hover:bg-green-100 transition"
                            title="Share on WhatsApp"
                            style={{ lineHeight: 0 }}
                          >
                            {/* Share Arrow Icon Only */}
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24" className="text-green-600">
                              <path d="M18.793 8.793l-7.086-7.086a1 1 0 0 0-1.707.707v3.586c-4.418 0-8 3.582-8 8 0 1.657.672 3.157 1.757 4.243a1 1 0 0 0 1.414-1.414A5.978 5.978 0 0 1 4 14c0-3.309 2.691-6 6-6v3.586a1 1 0 0 0 1.707.707l7.086-7.086a1 1 0 0 0 0-1.414z"/>
                            </svg>
                          </button>
                        </div>

                        {/* Price */}
                        <div className="flex items-end gap-2 pt-3 border-t">
                          <span className="text-2xl font-bold text-gray-900">
                            ₹{book.price}
                          </span>
                          {book.originalPrice > book.price && (
                            <span className="text-sm text-gray-500 line-through mb-1">
                              ₹{book.originalPrice}
                            </span>
                          )}
                        </div>

                        {/* Buttons: Add to Cart + View Details */}
                        <div className="mt-3 flex gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              addToCart(book);
                            }}
                            className="flex-1 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
                          >
                            Add to Cart
                          </button>

                          <button
                            onClick={() => router.push(`/books/${book._id}`)}
                            className="flex-1 py-2 border border-gray-300 text-gray-800 rounded-lg font-medium hover:bg-gray-100 transition flex items-center justify-center gap-1"
                          >
                            View Details
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                </div>

                {/* Load More Button */}
                {currentPage < totalPages && (
                  <div className="flex justify-center mt-8">
                    <button
                      onClick={() => fetchBooks(currentPage + 1)}
                      disabled={loading}
                      className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition"
                    >
                      {loading ? 'Loading...' : 'Load More Books'}
                    </button>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
    </>
  );
}