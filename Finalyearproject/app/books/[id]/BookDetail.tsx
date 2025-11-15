'use client';
import Header from '../../../components/Header';
import Link from 'next/link';
import { useState } from 'react';

interface BookDetailProps {
  bookId: string;
}

export default function BookDetail({ bookId }: BookDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState('description');

  // Mock book data - in real app, fetch based on bookId
  const book = {
    id: bookId,
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest',
    isbn: '978-0262033848',
    edition: '3rd Edition',
    publisher: 'MIT Press',
    language: 'English',
    pages: 1312,
    subject: 'Computer Science',
    course: 'Data Structures & Algorithms',
    semester: '3rd Semester',
    price: 800,
    originalPrice: 1200,
    condition: 'Like New',
    conditionDetails: 'No highlighting, no writing. Pages are clean and binding is tight.',
    description: 'This book provides a comprehensive introduction to the modern study of computer algorithms. It presents many algorithms and covers them in considerable depth, yet makes their design and analysis accessible to all levels of readers.',
    features: [
      'Comprehensive coverage of algorithms',
      'Mathematical rigor with practical applications',
      'Extensive exercises and problems',
      'Clear explanations and pseudocode',
      'Updated content for 3rd edition'
    ],
    images: [
      'https://readdy.ai/api/search-image?query=Introduction%20to%20Algorithms%20textbook%20cover%20front%20view%20on%20clean%20white%20background%2C%20academic%20computer%20science%20book%20with%20professional%20design%2C%20clear%20typography%2C%20minimalist%20style&width=400&height=500&seq=1&orientation=portrait',
      'https://readdy.ai/api/search-image?query=Introduction%20to%20Algorithms%20textbook%20back%20cover%20view%20on%20clean%20white%20background%2C%20academic%20computer%20science%20book%20showing%20table%20of%20contents%20and%20author%20information&width=400&height=500&seq=2&orientation=portrait',
      'https://readdy.ai/api/search-image?query=Introduction%20to%20Algorithms%20textbook%20spine%20view%20on%20clean%20white%20background%2C%20academic%20computer%20science%20book%20showing%20title%20and%20authors%20clearly&width=400&height=500&seq=3&orientation=portrait'
    ],
    seller: {
      name: 'Rahul Kumar',
      rating: 4.8,
      totalSales: 45,
      responseTime: '2 hours',
      location: 'Delhi, India',
      memberSince: 'March 2023',
      verified: true
    },
    shipping: {
      methods: ['Standard Delivery', 'Express Delivery', 'Local Pickup'],
      charges: {
        standard: 50,
        express: 120,
        pickup: 0
      },
      estimatedDays: {
        standard: '5-7 days',
        express: '2-3 days',
        pickup: 'Same day'
      }
    },
    reviews: [
      {
        id: 1,
        user: 'Priya S.',
        rating: 5,
        date: '2024-01-10',
        comment: 'Excellent condition! Exactly as described. Fast shipping and great communication.',
        verified: true
      },
      {
        id: 2,
        user: 'Arjun M.',
        rating: 4,
        date: '2024-01-05',
        comment: 'Good book, minor wear but still in great condition. Seller was responsive.',
        verified: true
      }
    ],
    relatedBooks: [
      {
        id: '2',
        title: 'Data Structures and Algorithms in Java',
        author: 'Robert Lafore',
        price: 580,
        originalPrice: 850,
        image: 'https://readdy.ai/api/search-image?query=Data%20Structures%20Java%20programming%20textbook%20cover%20on%20clean%20white%20background%2C%20computer%20science%20book%20with%20code%20snippets%20design%2C%20professional%20educational%20style&width=150&height=200&seq=4&orientation=portrait'
      },
      {
        id: '3',
        title: 'Algorithms Design Manual',
        author: 'Steven Skiena',
        price: 720,
        originalPrice: 1100,
        image: 'https://readdy.ai/api/search-image?query=Algorithms%20Design%20Manual%20textbook%20cover%20on%20clean%20white%20background%2C%20computer%20science%20book%20with%20algorithm%20diagrams%2C%20professional%20educational%20design&width=150&height=200&seq=5&orientation=portrait'
      }
    ]
  };

  const discount = Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100);

  const handleAddToCart = () => {
    console.log('Added to cart:', { bookId, quantity });
    // Add to cart logic
  };

  const handleBuyNow = () => {
    console.log('Buy now:', { bookId, quantity });
    // Buy now logic
  };

  const handleContactSeller = () => {
    console.log('Contact seller');
    // Contact seller logic
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-blue-600 cursor-pointer">Home</Link>
          <i className="ri-arrow-right-s-line"></i>
          <Link href="/browse" className="hover:text-blue-600 cursor-pointer">Books</Link>
          <i className="ri-arrow-right-s-line"></i>
          <Link href={`/browse?subject=${book.subject}`} className="hover:text-blue-600 cursor-pointer">{book.subject}</Link>
          <i className="ri-arrow-right-s-line"></i>
          <span className="text-gray-900">{book.title}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <div className="mb-4">
              <img
                src={book.images[selectedImage]}
                alt={book.title}
                className="w-full h-96 object-cover rounded-lg border"
              />
            </div>
            <div className="flex space-x-4">
              {book.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-24 border-2 rounded-lg overflow-hidden cursor-pointer ${
                    selectedImage === index ? 'border-blue-500' : 'border-gray-300'
                  }`}
                >
                  <img src={image} alt={`View ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Book Details */}
          <div>
            <div className="mb-4">
              <span className="text-sm text-blue-600 font-medium bg-blue-50 px-3 py-1 rounded-full">
                {book.subject}
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">{book.title}</h1>
            <p className="text-lg text-gray-600 mb-6">by {book.author}</p>

            <div className="flex items-center space-x-4 mb-6">
              <span className="text-3xl font-bold text-gray-900">₹{book.price}</span>
              <span className="text-xl text-gray-500 line-through">₹{book.originalPrice}</span>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                {discount}% OFF
              </span>
            </div>

            <div className="mb-6">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                book.condition === 'Like New' ? 'bg-green-100 text-green-800' :
                book.condition === 'Good' ? 'bg-yellow-100 text-yellow-800' :
                'bg-orange-100 text-orange-800'
              }`}>
                Condition: {book.condition}
              </span>
              <p className="text-sm text-gray-600 mt-2">{book.conditionDetails}</p>
            </div>

            {/* Key Details */}
            <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
              <div>
                <span className="text-gray-600">Edition:</span>
                <span className="ml-2 font-medium">{book.edition}</span>
              </div>
              <div>
                <span className="text-gray-600">Pages:</span>
                <span className="ml-2 font-medium">{book.pages}</span>
              </div>
              <div>
                <span className="text-gray-600">ISBN:</span>
                <span className="ml-2 font-medium">{book.isbn}</span>
              </div>
              <div>
                <span className="text-gray-600">Language:</span>
                <span className="ml-2 font-medium">{book.language}</span>
              </div>
              <div>
                <span className="text-gray-600">Course:</span>
                <span className="ml-2 font-medium">{book.course}</span>
              </div>
              <div>
                <span className="text-gray-600">Semester:</span>
                <span className="ml-2 font-medium">{book.semester}</span>
              </div>
            </div>

            {/* Seller Info */}
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-medium text-gray-900">{book.seller.name}</h3>
                    {book.seller.verified && (
                      <i className="ri-verified-badge-fill text-blue-500"></i>
                    )}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                    <div className="flex items-center space-x-1">
                      <i className="ri-star-fill text-yellow-400"></i>
                      <span>{book.seller.rating}</span>
                    </div>
                    <span>•</span>
                    <span>{book.seller.totalSales} sales</span>
                    <span>•</span>
                    <span>{book.seller.location}</span>
                  </div>
                </div>
                <button 
                  onClick={handleContactSeller}
                  className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-message-line mr-2"></i>
                  Contact Seller
                </button>
              </div>
            </div>

            {/* Shipping Options */}
            <div className="mb-6">
              <h3 className="font-medium text-gray-900 mb-3">Shipping Options</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Standard Delivery (5-7 days)</span>
                  <span className="font-medium">₹{book.shipping.charges.standard}</span>
                </div>
                <div className="flex justify-between">
                  <span>Express Delivery (2-3 days)</span>
                  <span className="font-medium">₹{book.shipping.charges.express}</span>
                </div>
                <div className="flex justify-between">
                  <span>Local Pickup</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
              </div>
            </div>

            {/* Quantity and Actions */}
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-700">Quantity:</span>
                <div className="flex items-center border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-gray-50 cursor-pointer"
                  >
                    <i className="ri-subtract-line text-sm"></i>
                  </button>
                  <span className="px-4 py-2 font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-gray-50 cursor-pointer"
                  >
                    <i className="ri-add-line text-sm"></i>
                  </button>
                </div>
              </div>

              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`p-3 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer ${
                  isWishlisted ? 'text-red-500 border-red-200' : 'text-gray-600 border-gray-300'
                }`}
              >
                <i className={`${isWishlisted ? 'ri-heart-fill' : 'ri-heart-line'}`}></i>
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4 mb-8">
              <button
                onClick={handleAddToCart}
                className="flex-1 border border-blue-600 text-blue-600 py-3 px-6 rounded-lg font-medium hover:bg-blue-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <i className="ri-shopping-cart-line mr-2"></i>
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                <i className="ri-shopping-bag-line mr-2"></i>
                Buy Now
              </button>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center justify-center space-x-8 text-xs text-gray-500 border-t pt-4">
              <div className="flex items-center space-x-1">
                <i className="ri-shield-check-line text-green-500"></i>
                <span>Secure Payment</span>
              </div>
              <div className="flex items-center space-x-1">
                <i className="ri-truck-line text-blue-500"></i>
                <span>Fast Delivery</span>
              </div>
              <div className="flex items-center space-x-1">
                <i className="ri-customer-service-2-line text-purple-500"></i>
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Information Tabs */}
        <div className="mt-12">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8">
              {[
                { key: 'description', label: 'Description' },
                { key: 'features', label: 'Features' },
                { key: 'reviews', label: `Reviews (${book.reviews.length})` },
                { key: 'seller', label: 'Seller Info' }
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap cursor-pointer ${
                    activeTab === tab.key
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="py-8">
            {activeTab === 'description' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">About This Book</h3>
                <p className="text-gray-700 leading-relaxed">{book.description}</p>
                <div className="grid md:grid-cols-2 gap-8 mt-8">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Book Details</h4>
                    <dl className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <dt className="text-gray-600">Publisher:</dt>
                        <dd className="font-medium">{book.publisher}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-gray-600">Edition:</dt>
                        <dd className="font-medium">{book.edition}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-gray-600">Pages:</dt>
                        <dd className="font-medium">{book.pages}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-gray-600">Language:</dt>
                        <dd className="font-medium">{book.language}</dd>
                      </div>
                    </dl>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Academic Info</h4>
                    <dl className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <dt className="text-gray-600">Subject:</dt>
                        <dd className="font-medium">{book.subject}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-gray-600">Course:</dt>
                        <dd className="font-medium">{book.course}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-gray-600">Recommended For:</dt>
                        <dd className="font-medium">{book.semester}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'features' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Key Features</h3>
                <ul className="space-y-3">
                  {book.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <i className="ri-check-line text-green-500 mt-0.5"></i>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-medium text-gray-900">Customer Reviews</h3>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <i className="ri-star-fill text-yellow-400"></i>
                      <span className="font-medium">{book.seller.rating}</span>
                    </div>
                    <span className="text-gray-600">({book.reviews.length} reviews)</span>
                  </div>
                </div>

                <div className="space-y-6">
                  {book.reviews.map((review) => (
                    <div key={review.id} className="border-b pb-6">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                            <i className="ri-user-line text-gray-600 text-sm"></i>
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-medium text-gray-900">{review.user}</span>
                              {review.verified && (
                                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                                  Verified Purchase
                                </span>
                              )}
                            </div>
                            <div className="flex items-center space-x-2">
                              <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                  <i
                                    key={i}
                                    className={`ri-star-${i < review.rating ? 'fill' : 'line'} text-yellow-400 text-sm`}
                                  ></i>
                                ))}
                              </div>
                              <span className="text-xs text-gray-500">{review.date}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'seller' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-6">Seller Information</h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                        <i className="ri-user-line text-gray-600 text-xl"></i>
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-medium text-gray-900">{book.seller.name}</h4>
                          {book.seller.verified && (
                            <i className="ri-verified-badge-fill text-blue-500"></i>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">Member since {book.seller.memberSince}</p>
                      </div>
                    </div>
                    <dl className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <dt className="text-gray-600">Rating:</dt>
                        <dd className="flex items-center space-x-1">
                          <i className="ri-star-fill text-yellow-400"></i>
                          <span className="font-medium">{book.seller.rating}</span>
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-gray-600">Total Sales:</dt>
                        <dd className="font-medium">{book.seller.totalSales}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-gray-600">Response Time:</dt>
                        <dd className="font-medium">{book.seller.responseTime}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-gray-600">Location:</dt>
                        <dd className="font-medium">{book.seller.location}</dd>
                      </div>
                    </dl>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Contact Seller</h4>
                    <button 
                      onClick={handleContactSeller}
                      className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <i className="ri-message-line mr-2"></i>
                      Send Message
                    </button>
                    <p className="text-xs text-gray-500 mt-2 text-center">
                      Average response time: {book.seller.responseTime}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Books */}
        {book.relatedBooks.length > 0 && (
          <div className="mt-12">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Related Books</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {book.relatedBooks.map((relatedBook) => (
                <Link key={relatedBook.id} href={`/books/${relatedBook.id}`} className="group cursor-pointer">
                  <div className="bg-white p-4 rounded-lg border group-hover:shadow-md transition-shadow">
                    <img
                      src={relatedBook.image}
                      alt={relatedBook.title}
                      className="w-full h-32 object-cover rounded mb-3"
                    />
                    <h4 className="font-medium text-gray-900 mb-1 group-hover:text-blue-600 line-clamp-2">
                      {relatedBook.title}
                    </h4>
                    <p className="text-sm text-gray-600 mb-2">{relatedBook.author}</p>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-gray-900">₹{relatedBook.price}</span>
                      <span className="text-sm text-gray-500 line-through">₹{relatedBook.originalPrice}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}