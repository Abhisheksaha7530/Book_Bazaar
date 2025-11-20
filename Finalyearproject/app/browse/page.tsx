'use client';
import Header from '../../components/Header';
import BookCard from '../../components/BookCard';
import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function BrowseContent() {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get('subject') || '';
  
  const [filters, setFilters] = useState({
    subject: initialSubject,
    priceRange: '',
    condition: '',
    sortBy: 'relevance'
  });

  const [books] = useState([
    {
      id: '1',
      title: 'Introduction to Algorithms',
      author: 'Thomas H. Cormen',
      subject: 'Computer Science',
      price: 800,
      originalPrice: 1200,
      condition: 'Like New',
      image: 'https://readdy.ai/api/search-image?query=Introduction%20to%20Algorithms%20textbook%20cover%20on%20clean%20white%20background%2C%20academic%20computer%20science%20book%20with%20professional%20design%2C%20clear%20typography%2C%20minimalist%20style&width=300&height=400&seq=1&orientation=portrait',
      seller: 'Rahul Kumar',
      rating: 4.8,
      location: 'Delhi'
    },
    {
      id: '2',
      title: 'Organic Chemistry',
      author: 'Morrison & Boyd',
      subject: 'Chemistry',
      price: 650,
      originalPrice: 950,
      condition: 'Good',
      image: 'https://readdy.ai/api/search-image?query=Organic%20Chemistry%20textbook%20cover%20on%20clean%20white%20background%2C%20academic%20chemistry%20book%20with%20molecular%20structure%20designs%2C%20professional%20educational%20book%20design&width=300&height=400&seq=2&orientation=portrait',
      seller: 'Priya Sharma',
      rating: 4.6,
      location: 'Mumbai'
    },
    {
      id: '3',
      title: 'Engineering Mathematics',
      author: 'B.S. Grewal',
      subject: 'Mathematics',
      price: 450,
      originalPrice: 750,
      condition: 'Good',
      image: 'https://readdy.ai/api/search-image?query=Engineering%20Mathematics%20textbook%20cover%20on%20clean%20white%20background%2C%20academic%20mathematics%20book%20with%20geometric%20patterns%2C%20professional%20educational%20design&width=300&height=400&seq=3&orientation=portrait',
      seller: 'Arjun Patel',
      rating: 4.5,
      location: 'Bangalore'
    },
    {
      id: '4',
      title: 'Physics for Engineers',
      author: 'Resnick & Halliday',
      subject: 'Physics',
      price: 720,
      originalPrice: 1100,
      condition: 'Like New',
      image: 'https://readdy.ai/api/search-image?query=Physics%20textbook%20cover%20on%20clean%20white%20background%2C%20academic%20physics%20book%20with%20scientific%20diagrams%2C%20professional%20educational%20book%20design&width=300&height=400&seq=4&orientation=portrait',
      seller: 'Sneha Reddy',
      rating: 4.9,
      location: 'Hyderabad'
    },
    {
      id: '5',
      title: 'Data Structures and Algorithms in Java',
      author: 'Robert Lafore',
      subject: 'Computer Science',
      price: 580,
      originalPrice: 850,
      condition: 'Good',
      image: 'https://readdy.ai/api/search-image?query=Data%20Structures%20Java%20programming%20textbook%20cover%20on%20clean%20white%20background%2C%20computer%20science%20book%20with%20code%20snippets%20design%2C%20professional%20educational%20style&width=300&height=400&seq=5&orientation=portrait',
      seller: 'Vikash Singh',
      rating: 4.4,
      location: 'Pune'
    },
    {
      id: '6',
      title: 'Mechanical Engineering Design',
      author: 'Shigley',
      subject: 'Engineering',
      price: 900,
      originalPrice: 1400,
      condition: 'Like New',
      image: 'https://readdy.ai/api/search-image?query=Mechanical%20Engineering%20Design%20textbook%20cover%20on%20clean%20white%20background%2C%20engineering%20book%20with%20technical%20diagrams%2C%20professional%20educational%20design&width=300&height=400&seq=6&orientation=portrait',
      seller: 'Amit Gupta',
      rating: 4.7,
      location: 'Chennai'
    }
  ]);

  const subjects = ['Computer Science', 'Engineering', 'Mathematics', 'Physics', 'Chemistry', 'Biology'];
  const priceRanges = ['Under ₹300', '₹300-₹600', '₹600-₹900', 'Above ₹900'];
  const conditions = ['Like New', 'Good', 'Fair'];

  const filteredBooks = books.filter(book => {
    if (filters.subject && book.subject !== filters.subject) return false;
    if (filters.condition && book.condition !== filters.condition) return false;
    if (filters.priceRange) {
      const price = book.price;
      switch (filters.priceRange) {
        case 'Under ₹300':
          if (price >= 300) return false;
          break;
        case '₹300-₹600':
          if (price < 300 || price >= 600) return false;
          break;
        case '₹600-₹900':
          if (price < 600 || price >= 900) return false;
          break;
        case 'Above ₹900':
          if (price < 900) return false;
          break;
      }
    }
    return true;
  });

  // Sorting: compute a sorted copy (do NOT mutate filteredBooks)
const sortedBooks = [...filteredBooks].sort((a, b) => {
  const sortBy = filters.sortBy;

  switch (sortBy) {
    case 'price-low':
      return a.price - b.price;

    case 'price-high':
      return b.price - a.price;

    case 'rating':
      return b.rating - a.rating;

    case 'relevance':
    default:
      // Keep original order (use index in original books array)
      const idxA = books.findIndex(book => book.id === a.id);
      const idxB = books.findIndex(book => book.id === b.id);
      return idxA - idxB;
  }
});


  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Browse Books</h1>
          <p className="text-gray-600">{filteredBooks.length} books found</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-sm border sticky top-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Filters</h2>
              
              {/* Subject Filter */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Subject</h3>
                <div className="space-y-2">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="subject"
                      value=""
                      checked={filters.subject === ''}
                      onChange={(e) => setFilters({...filters, subject: e.target.value})}
                      className="mr-2 cursor-pointer"
                    />
                    <span className="text-sm">All Subjects</span>
                  </label>
                  {subjects.map(subject => (
                    <label key={subject} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="subject"
                        value={subject}
                        checked={filters.subject === subject}
                        onChange={(e) => setFilters({...filters, subject: e.target.value})}
                        className="mr-2 cursor-pointer"
                      />
                      <span className="text-sm">{subject}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Price Range</h3>
                <div className="space-y-2">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="priceRange"
                      value=""
                      checked={filters.priceRange === ''}
                      onChange={(e) => setFilters({...filters, priceRange: e.target.value})}
                      className="mr-2 cursor-pointer"
                    />
                    <span className="text-sm">All Prices</span>
                  </label>
                  {priceRanges.map(range => (
                    <label key={range} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="priceRange"
                        value={range}
                        checked={filters.priceRange === range}
                        onChange={(e) => setFilters({...filters, priceRange: e.target.value})}
                        className="mr-2 cursor-pointer"
                      />
                      <span className="text-sm">{range}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Condition Filter */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Condition</h3>
                <div className="space-y-2">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="condition"
                      value=""
                      checked={filters.condition === ''}
                      onChange={(e) => setFilters({...filters, condition: e.target.value})}
                      className="mr-2 cursor-pointer"
                    />
                    <span className="text-sm">All Conditions</span>
                  </label>
                  {conditions.map(condition => (
                    <label key={condition} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="condition"
                        value={condition}
                        checked={filters.condition === condition}
                        onChange={(e) => setFilters({...filters, condition: e.target.value})}
                        className="mr-2 cursor-pointer"
                      />
                      <span className="text-sm">{condition}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              <button
                onClick={() => setFilters({subject: '', priceRange: '', condition: '', sortBy: 'relevance'})}
                className="w-full text-blue-600 hover:text-blue-700 text-sm font-medium cursor-pointer whitespace-nowrap"
              >
                Clear All Filters
              </button>
            </div>
          </div>

          {/* Books Grid */}
          <div className="lg:col-span-3">
            {/* Sort Options */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600">{filteredBooks.length} books found</p>
              <div className="flex items-center space-x-2">
                <label htmlFor="sort" className="text-sm text-gray-700">Sort by:</label>
                <div className="relative">
                  <select
                    id="sort"
                    value={filters.sortBy}
                    onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
                    className="pr-8 pl-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  >
                    <option value="relevance">Relevance</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Rating</option>
                  </select>
                  <i className="ri-arrow-down-s-line absolute right-2 top-1.5 text-gray-400 pointer-events-none text-sm"></i>
                </div>
              </div>
            </div>

            {/* Books Grid */}
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {sortedBooks.map((book) => (
                    <BookCard key={book.id} {...book} />
                      ))}
            </div>

            {filteredBooks.length === 0 && (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-book-line text-3xl text-gray-400"></i>
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">No books found</h2>
                <p className="text-gray-600 mb-6">Try adjusting your filters or search terms</p>
                <button
                  onClick={() => setFilters({subject: '', priceRange: '', condition: '', sortBy: 'relevance'})}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Browse() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>}>
      <BrowseContent />
    </Suspense>
  );
}