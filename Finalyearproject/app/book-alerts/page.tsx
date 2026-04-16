
'use client';
// import Head from 'next/head';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useState } from 'react';

export const metadata = {
  title: "Book Alerts | BookHub",
};

export default function BookAlerts() {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      bookTitle: 'Data Structures and Algorithms in Java',
      author: 'Robert Lafore',
      course: 'Computer Science',
      semester: '3rd',
      targetPrice: 800,
      status: 'active',
      created: '2024-01-15'
    },
    {
      id: 2,
      bookTitle: 'Digital Signal Processing',
      author: 'John G. Proakis',
      course: 'Electronics Engineering',
      semester: '5th',
      targetPrice: 1200,
      status: 'triggered',
      created: '2024-01-10'
    }
  ]);

  const [newAlert, setNewAlert] = useState({
    bookTitle: '',
    author: '',
    course: '',
    semester: '',
    targetPrice: ''
  });

  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const alert = {
      id: Date.now(),
      ...newAlert,
      targetPrice: parseInt(newAlert.targetPrice),
      status: 'active',
      created: new Date().toISOString().split('T')[0]
    };
    setAlerts([alert, ...alerts]);
    setNewAlert({ bookTitle: '', author: '', course: '', semester: '', targetPrice: '' });
    setShowForm(false);
  };

  const deleteAlert = (id: number) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  return (
    <>
      {/* <Head>
        <title>Book Alerts | BookHub</title>
      </Head> */}
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Book Availability Alerts</h1>
          <p className="text-gray-600">Get notified when your desired books become available at your target price.</p>
        </div>

        {/* Create Alert Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 cursor-pointer whitespace-nowrap"
          >
            <i className="ri-notification-line"></i>
            <span>Create New Alert</span>
          </button>
        </div>

        {/* Alert Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Create Book Alert</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Book Title *</label>
                  <input
                    type="text"
                    required
                    value={newAlert.bookTitle}
                    onChange={(e) => setNewAlert({ ...newAlert, bookTitle: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter book title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Author</label>
                  <input
                    type="text"
                    value={newAlert.author}
                    onChange={(e) => setNewAlert({ ...newAlert, author: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter author name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Course</label>
                  <div className="relative">
                    <select
                      value={newAlert.course}
                      onChange={(e) => setNewAlert({ ...newAlert, course: e.target.value })}
                      className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
                    >
                      <option value="">Select course</option>
                      <option value="Computer Science">Computer Science</option>
                      <option value="Electronics Engineering">Electronics Engineering</option>
                      <option value="Mechanical Engineering">Mechanical Engineering</option>
                      <option value="Civil Engineering">Civil Engineering</option>
                      <option value="Electrical Engineering">Electrical Engineering</option>
                      <option value="MBA">MBA</option>
                    </select>
                    <i className="ri-arrow-down-s-line absolute right-2 top-2.5 text-gray-400 pointer-events-none"></i>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Semester</label>
                  <div className="relative">
                    <select
                      value={newAlert.semester}
                      onChange={(e) => setNewAlert({ ...newAlert, semester: e.target.value })}
                      className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
                    >
                      <option value="">Select semester</option>
                      <option value="1st">1st Semester</option>
                      <option value="2nd">2nd Semester</option>
                      <option value="3rd">3rd Semester</option>
                      <option value="4th">4th Semester</option>
                      <option value="5th">5th Semester</option>
                      <option value="6th">6th Semester</option>
                      <option value="7th">7th Semester</option>
                      <option value="8th">8th Semester</option>
                    </select>
                    <i className="ri-arrow-down-s-line absolute right-2 top-2.5 text-gray-400 pointer-events-none"></i>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Target Price (₹) *</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={newAlert.targetPrice}
                    onChange={(e) => setNewAlert({ ...newAlert, targetPrice: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter target price"
                  />
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Create Alert
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Alerts List */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="px-6 py-4 border-b">
            <h2 className="text-xl font-semibold text-gray-900">Your Alerts ({alerts.length})</h2>
          </div>
          
          {alerts.length === 0 ? (
            <div className="p-8 text-center">
              <i className="ri-notification-off-line text-4xl text-gray-400 mb-4"></i>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No alerts created yet</h3>
              <p className="text-gray-600 mb-4">Create your first book alert to get notified when books become available.</p>
              <button
                onClick={() => setShowForm(true)}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                Create Alert
              </button>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {alerts.map((alert) => (
                <div key={alert.id} className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-medium text-gray-900">{alert.bookTitle}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          alert.status === 'active' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {alert.status === 'active' ? 'Active' : 'Book Available!'}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div>
                          <span className="font-medium">Author:</span>
                          <div>{alert.author || 'Any author'}</div>
                        </div>
                        <div>
                          <span className="font-medium">Course:</span>
                          <div>{alert.course || 'Any course'}</div>
                        </div>
                        <div>
                          <span className="font-medium">Semester:</span>
                          <div>{alert.semester || 'Any semester'}</div>
                        </div>
                        <div>
                          <span className="font-medium">Target Price:</span>
                          <div className="text-green-600 font-semibold">₹{alert.targetPrice}</div>
                        </div>
                      </div>
                      
                      <div className="mt-2 text-xs text-gray-500">
                        Created on {new Date(alert.created).toLocaleDateString()}
                      </div>
                    </div>
                    
                    <div className="flex space-x-2 ml-4">
                      {alert.status === 'triggered' && (
                        <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors text-sm cursor-pointer whitespace-nowrap">
                          View Book
                        </button>
                      )}
                      <button
                        onClick={() => deleteAlert(alert.id)}
                        className="text-red-600 hover:text-red-700 p-2 cursor-pointer"
                      >
                        <i className="ri-delete-bin-line"></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* How It Works */}
        <div className="mt-12 bg-blue-50 rounded-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">How Book Alerts Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-notification-3-line text-white text-xl"></i>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">1. Create Alert</h3>
              <p className="text-gray-600 text-sm">Specify the book you want and your target price.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-search-eye-line text-white text-xl"></i>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">2. We Monitor</h3>
              <p className="text-gray-600 text-sm">Our system continuously checks for matching books.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-mail-send-line text-white text-xl"></i>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">3. Get Notified</h3>
              <p className="text-gray-600 text-sm">Receive instant notifications when books are available.</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
    </>
  );
}
