// app/books/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/navigation';
import { Star, Filter, ChevronRight, BookOpen, X, SlidersHorizontal } from 'lucide-react';
import BookCard from '../../components/BookCard';

interface Book {
  _id: string;
  title: string;
  author: string;
  isbn: string;
  subject: string;
  course: string;
  semester: string;
  price: number;
  originalPrice: number;
  condition: string;
  conditionDetails: string;
  description: string;
  features: string[];
  images: string[];
  status: string;
  averageRating: number;
  totalReviews: number;
}

export default function BooksPage() {
  const router = useRouter();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [filters, setFilters] = useState({
    subject: [] as string[],
    condition: [] as string[],
    priceSort: 'default'
  });

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/v1/book/');
      const data = await response.json();
      setBooks(Array.isArray(data) ? data : data.books || []);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredBooks = () => {
    let filtered = [...books];

    if (filters.subject.length > 0) {
      filtered = filtered.filter(book => filters.subject.includes(book.subject));
    }

    if (filters.condition.length > 0) {
      filtered = filtered.filter(book => filters.condition.includes(book.condition));
    }

    if (filters.priceSort === 'low-high') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (filters.priceSort === 'high-low') {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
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
  };

  const subjects = ['Engineering', 'Computer Science', 'Mathematics', 'Physics', 'Chemistry', 'Business', 'Medicine'];
  const conditions = ['New', 'Like New', 'Good', 'Fair'];
  const filteredBooks = getFilteredBooks();
  const activeFilterCount = filters.subject.length + filters.condition.length + (filters.priceSort !== 'default' ? 1 : 0);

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
        <title>Books | BookHub</title>
      </Head>
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Browse Books</h1>
            
            {/* Mobile Filter Button */}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
                {filteredBooks.map(book => (
                  <BookCard
                    key={book._id}
                    id={book._id}
                    title={book.title}
                    author={book.author}
                    subject={book.subject}
                    price={book.price}
                    originalPrice={book.originalPrice}
                    condition={book.condition}
                    image={book.images && book.images.length > 0 ? book.images[0] : ''}
                    seller={book.seller || 'Unknown'}
                    rating={book.averageRating || 0}
                    location={book.location || ''}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}