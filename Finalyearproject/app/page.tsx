
'use client';
import Header from '../components/Header';
import BookCard from '../components/BookCard';
import Link from 'next/link';
import Footer from '../components/Footer';

export default function Home() {
  const featuredBooks = [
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
    }
  ];

  const subjects = [
    { name: 'Computer Science', count: 1250, icon: 'ri-computer-line' },
    { name: 'Engineering', count: 980, icon: 'ri-tools-line' },
    { name: 'Mathematics', count: 756, icon: 'ri-calculator-line' },
    { name: 'Physics', count: 643, icon: 'ri-test-tube-line' },
    { name: 'Chemistry', count: 567, icon: 'ri-flask-line' },
    { name: 'Biology', count: 432, icon: 'ri-plant-line' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://readdy.ai/api/search-image?query=College%20students%20studying%20with%20books%20in%20modern%20university%20library%2C%20diverse%20group%20of%20students%20reading%20textbooks%2C%20bright%20and%20clean%20academic%20environment%2C%20educational%20atmosphere&width=1200&height=600&seq=5&orientation=landscape')"
          }}
        />
        <div className="relative container mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-6">
              Buy & Sell Second-Hand Books
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Connect with fellow students to buy affordable textbooks and access free study materials. Get AI-powered recommendations based on your courses.
            </p>
            <div className="flex space-x-4">
              <Link href="/browse" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap">
                Browse Books
              </Link>
              <Link href="/sell" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap">
                Start Selling
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Why Choose BookHub?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-money-rupee-circle-line text-2xl text-blue-600"></i>
              </div>
              <h3 className="text-xl font-semibold mb-3">Save Money</h3>
              <p className="text-gray-600">Get textbooks at 40-70% discount compared to new books. Smart for students on budget.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-recycle-line text-2xl text-green-600"></i>
              </div>
              <h3 className="text-xl font-semibold mb-3">Eco-Friendly</h3>
              <p className="text-gray-600">Reduce paper waste by giving books a second life. Sustainable education for everyone.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-brain-line text-2xl text-purple-600"></i>
              </div>
              <h3 className="text-xl font-semibold mb-3">AI Recommendations</h3>
              <p className="text-gray-600">Get personalized book suggestions based on your courses and study patterns.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Subject */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Browse by Subject
          </h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
            {subjects.map((subject, index) => (
              <Link 
                key={index}
                href={`/browse?subject=${subject.name}`}
                className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow text-center cursor-pointer"
              >
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <i className={`${subject.icon} text-xl text-gray-700`}></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{subject.name}</h3>
                <p className="text-sm text-gray-600">{subject.count} books</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Featured Books</h2>
            <Link href="/browse" className="text-blue-600 hover:text-blue-700 font-medium cursor-pointer whitespace-nowrap">
              View All Books →
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} {...book} />
            ))}
          </div>
        </div>
      </section>

      {/* Free Resources CTA */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Access Free Study Resources
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Get free lab materials, lecture notes, and previous year question papers from your seniors and peers.
          </p>
          <Link href="/resources" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">
            Explore Resources
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
