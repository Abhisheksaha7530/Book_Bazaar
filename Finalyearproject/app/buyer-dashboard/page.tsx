
'use client';
import Head from 'next/head';
import Header from '../../components/Header';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function BuyerDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [user, setUser] = useState<any>(null);

  const [stats] = useState({
    totalOrders: 8,
    activeOrders: 2,
    completedOrders: 5,
    cancelledOrders: 1,
    totalSpent: 4850,
    savedAmount: 3200,
    wishlistItems: 12,
    alerts: 3
  });

  const [orders] = useState([
    {
      id: '#ORD-101',
      bookTitle: 'Introduction to Machine Learning',
      seller: 'Raj Kumar',
      price: 750,
      status: 'delivered',
      date: '2024-01-14',
      expectedDelivery: '2024-01-18',
      trackingId: 'TRK987654321',
      deliveredDate: '2024-01-16',
      orderProgress: [
        { status: 'Order Placed', date: '2024-01-14', completed: true },
        { status: 'Seller Accepted', date: '2024-01-14', completed: true },
        { status: 'Shipped', date: '2024-01-15', completed: true },
        { status: 'Out for Delivery', date: '2024-01-16', completed: true },
        { status: 'Delivered', date: '2024-01-16', completed: true }
      ]
    },
    {
      id: '#ORD-102',
      bookTitle: 'Digital Signal Processing',
      seller: 'Priya Sharma',
      price: 580,
      status: 'shipped',
      date: '2024-01-15',
      expectedDelivery: '2024-01-20',
      trackingId: 'TRK123456789',
      orderProgress: [
        { status: 'Order Placed', date: '2024-01-15', completed: true },
        { status: 'Seller Accepted', date: '2024-01-15', completed: true },
        { status: 'Shipped', date: '2024-01-16', completed: true },
        { status: 'Out for Delivery', date: '', completed: false },
        { status: 'Delivered', date: '', completed: false }
      ]
    },
    {
      id: '#ORD-103',
      bookTitle: 'Computer Networks',
      seller: 'Arjun Patel',
      price: 690,
      status: 'pending',
      date: '2024-01-17',
      expectedDelivery: '2024-01-22',
      orderProgress: [
        { status: 'Order Placed', date: '2024-01-17', completed: true },
        { status: 'Seller Accepted', date: '', completed: false },
        { status: 'Shipped', date: '', completed: false },
        { status: 'Out for Delivery', date: '', completed: false },
        { status: 'Delivered', date: '', completed: false }
      ]
    },
    {
      id: '#ORD-104',
      bookTitle: 'Database Management',
      seller: 'Sneha Reddy',
      price: 620,
      status: 'cancelled',
      date: '2024-01-12',
      cancelReason: 'Book condition not as described',
      cancelledBy: 'buyer',
      cancelDate: '2024-01-13'
    }
  ]);

  const [wishlist] = useState([
    {
      id: '1',
      title: 'Artificial Intelligence',
      author: 'Stuart Russell',
      currentPrice: 850,
      originalPrice: 1200,
      targetPrice: 700,
      available: true
    },
    {
      id: '2',
      title: 'Operating Systems',
      author: 'Silberschatz',
      currentPrice: 950,
      originalPrice: 1400,
      targetPrice: 800,
      available: false
    }
  ]);

  const [recentActivity] = useState([
    { type: 'order', message: 'Your order for "Machine Learning" has been shipped', time: '2 hours ago', icon: 'ri-truck-line', color: 'text-blue-600' },
    { type: 'alert', message: 'Price drop alert for "Data Structures"', time: '1 day ago', icon: 'ri-notification-line', color: 'text-green-600' },
    { type: 'review', message: 'Review request for "Computer Networks"', time: '2 days ago', icon: 'ri-star-line', color: 'text-yellow-600' },
    { type: 'message', message: 'New message from seller "Raj Kumar"', time: '3 days ago', icon: 'ri-message-line', color: 'text-purple-600' }
  ]);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleCancelOrder = (orderId: string) => {
    console.log(`Cancel order ${orderId}`);
    // Handle order cancellation
  };

  return (
    <>
      <Head>
        <title>Buyer Dashboard | BookHub</title>
      </Head>
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Buyer Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user?.fullName || 'Buyer'}! Track your orders and discover new books</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Orders</p>
                <p className="text-2xl font-bold text-blue-600">{stats.totalOrders}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <i className="ri-shopping-bag-line text-2xl text-blue-600"></i>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Orders</p>
                <p className="text-2xl font-bold text-orange-600">{stats.activeOrders}</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <i className="ri-time-line text-2xl text-orange-600"></i>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Amount Saved</p>
                <p className="text-2xl font-bold text-green-600">₹{stats.savedAmount.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <i className="ri-money-rupee-circle-line text-2xl text-green-600"></i>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Wishlist Items</p>
                <p className="text-2xl font-bold text-purple-600">{stats.wishlistItems}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <i className="ri-heart-line text-2xl text-purple-600"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm border mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[{
                key: 'overview',
                label: 'Overview',
                icon: 'ri-dashboard-line'
              },
              {
                key: 'orders',
                label: 'My Orders',
                icon: 'ri-shopping-bag-line'
              },
              {
                key: 'wishlist',
                label: 'Wishlist',
                icon: 'ri-heart-line'
              },
              {
                key: 'alerts',
                label: 'Price Alerts',
                icon: 'ri-notification-line'
              }].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap cursor-pointer ${
                    activeTab === tab.key
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <i className={`${tab.icon} mr-2`}></i>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid lg:grid-cols-3 gap-6">
                  {/* Recent Activity */}
                  <div className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
                    </div>
                    <div className="space-y-3">
                      {recentActivity.map((activity, index) => (
                        <div key={index} className="flex items-center space-x-4 p-3 border rounded-lg">
                          <div className={`w-8 h-8 flex items-center justify-center rounded-full bg-gray-100`}>
                            <i className={`${activity.icon} text-sm ${activity.color}`}></i>
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">{activity.message}</p>
                            <p className="text-xs text-gray-500">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                      <Link href="/browse" className="block w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors text-center cursor-pointer">
                        <i className="ri-search-line mr-2"></i>
                        Browse Books
                      </Link>
                      <Link href="/cart" className="block w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors text-center cursor-pointer">
                        <i className="ri-shopping-cart-line mr-2"></i>
                        View Cart
                      </Link>
                      <Link href="/book-alerts" className="block w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors text-center cursor-pointer">
                        <i className="ri-notification-line mr-2"></i>
                        Set Price Alert
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Total Spent</p>
                        <p className="text-xl font-bold text-gray-900">₹{stats.totalSpent}</p>
                      </div>
                      <i className="ri-wallet-line text-2xl text-gray-400"></i>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Books Bought</p>
                        <p className="text-xl font-bold text-gray-900">{stats.completedOrders}</p>
                      </div>
                      <i className="ri-book-line text-2xl text-gray-400"></i>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Money Saved</p>
                        <p className="text-xl font-bold text-gray-900">₹{stats.savedAmount}</p>
                      </div>
                      <i className="ri-coin-line text-2xl text-gray-400"></i>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-medium text-gray-900">Order History</h3>
                  <div className="relative">
                    <select className="pr-8 pl-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer">
                      <option>All Orders</option>
                      <option>Pending</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>
                    </select>
                    <i className="ri-arrow-down-s-line absolute right-2 top-2.5 text-gray-400 pointer-events-none"></i>
                  </div>
                </div>

                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="border rounded-lg p-6 bg-white">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div>
                            <h4 className="font-medium text-gray-900">{order.bookTitle}</h4>
                            <p className="text-sm text-gray-600">Order {order.id}</p>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-gray-900">₹{order.price}</p>
                          <p className="text-sm text-gray-500">{order.date}</p>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 text-sm mb-4">
                        <div>
                          <p className="text-gray-600">Seller</p>
                          <p className="font-medium">{order.seller}</p>
                        </div>
                        {order.trackingId && (
                          <div>
                            <p className="text-gray-600">Tracking ID</p>
                            <p className="font-medium">{order.trackingId}</p>
                          </div>
                        )}
                        {order.expectedDelivery && (
                          <div>
                            <p className="text-gray-600">Expected Delivery</p>
                            <p className="font-medium">{order.expectedDelivery}</p>
                          </div>
                        )}
                      </div>

                      {/* Order Progress for Active Orders */}
                      {order.orderProgress && (order.status === 'shipped' || order.status === 'delivered' || order.status === 'pending') && (
                        <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between">
                            {order.orderProgress.map((step, index) => (
                              <div key={index} className="flex flex-col items-center flex-1">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                                  step.completed
                                    ? 'bg-green-500 text-white'
                                    : 'bg-gray-300 text-gray-600'
                                }`}>
                                  {step.completed ? '' : index + 1}
                                </div>
                                <p className="text-xs text-gray-600 text-center mt-1">{step.status}</p>
                                {step.date && (
                                  <p className="text-xs text-gray-500">{step.date}</p>
                                )}
                                {index < order.orderProgress.length - 1 && (
                                  <div className={`h-px w-full mt-2 ${
                                    step.completed ? 'bg-green-500' : 'bg-gray-300'
                                  }`}></div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {order.status === 'delivered' && order.deliveredDate && (
                        <div className="mb-4 p-3 bg-green-50 rounded-lg">
                          <p className="text-sm text-green-800">
                            <i className="ri-check-line mr-2"></i>
                            Delivered successfully on {order.deliveredDate}
                          </p>
                        </div>
                      )}

                      {order.status === 'cancelled' && (
                        <div className="mb-4 p-3 bg-red-50 rounded-lg">
                          <p className="text-sm text-red-800">
                            <i className="ri-error-warning-line mr-2"></i>
                            Order cancelled by {order.cancelledBy} on {order.cancelDate}
                          </p>
                          <p className="text-sm text-red-700 mt-1">Reason: {order.cancelReason}</p>
                        </div>
                      )}

                      <div className="flex items-center space-x-3">
                        {order.trackingId && (order.status === 'shipped' || order.status === 'delivered') && (
                          <Link href={`/order-tracking?id=${order.trackingId}`} className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">
                            <i className="ri-truck-line mr-1"></i>
                            Track Order
                          </Link>
                        )}
                        {order.status === 'delivered' && (
                          <Link href={`/reviews?order=${order.id}`} className="bg-yellow-600 text-white px-4 py-2 rounded-md text-sm hover:bg-yellow-700 transition-colors cursor-pointer whitespace-nowrap">
                            <i className="ri-star-line mr-1"></i>
                            Write Review
                          </Link>
                        )}
                        {(order.status === 'pending' || order.status === 'shipped') && (
                          <button
                            onClick={() => handleCancelOrder(order.id)}
                            className="border border-red-300 text-red-600 px-4 py-2 rounded-md text-sm hover:bg-red-50 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <i className="ri-close-line mr-1"></i>
                            Cancel Order
                          </button>
                        )}
                        <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap">
                          <i className="ri-message-line mr-1"></i>
                          Contact Seller
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-medium text-gray-900">My Wishlist</h3>
                  <Link href="/browse" className="text-blue-600 hover:text-blue-700 text-sm cursor-pointer">
                    Browse Books
                  </Link>
                </div>

                <div className="space-y-4">
                  {wishlist.map((book) => (
                    <div key={book.id} className="border rounded-lg p-6 bg-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900 mb-1">{book.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">by {book.author}</p>
                          <div className="flex items-center space-x-4 text-sm">
                            <span className="text-green-600 font-medium">Current: ₹{book.currentPrice}</span>
                            <span className="text-gray-500 line-through">₹{book.originalPrice}</span>
                            <span className="text-blue-600">Target: ₹{book.targetPrice}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            book.available
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {book.available ? 'Available' : 'Out of Stock'}
                          </span>
                          {book.available && (
                            <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">
                              Add to Cart
                            </button>
                          )}
                          <button className="text-red-600 hover:text-red-700 p-2 cursor-pointer">
                            <i className="ri-delete-bin-line"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Alerts Tab */}
            {activeTab === 'alerts' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-medium text-gray-900">Price Alerts</h3>
                  <Link href="/book-alerts" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">
                    <i className="ri-add-line mr-2"></i>
                    Create Alert
                  </Link>
                </div>
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-notification-line text-2xl text-gray-400"></i>
                  </div>
                  <p className="text-gray-600">Your price alerts will appear here</p>
                  <Link href="/book-alerts" className="inline-block mt-4 text-blue-600 hover:text-blue-700 cursor-pointer">
                    Create your first alert →

                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
