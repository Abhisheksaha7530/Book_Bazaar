'use client';
import Header from '../../components/Header';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function SellerDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [user, setUser] = useState<any>(null);
  
  const [stats] = useState({
    totalEarnings: 15750,
    totalBooks: 28,
    activeListings: 12,
    soldBooks: 16,
    pendingOrders: 3,
    completedOrders: 13,
    totalViews: 1240,
    messageUnread: 5
  });

  const [orders] = useState([
    {
      id: '#ORD-001',
      bookTitle: 'Introduction to Algorithms',
      buyer: 'Priya Sharma',
      price: 800,
      status: 'pending',
      date: '2024-01-15',
      paymentStatus: 'paid',
      shippingAddress: 'Mumbai, Maharashtra',
      canCancel: true
    },
    {
      id: '#ORD-002',
      bookTitle: 'Engineering Mathematics',
      buyer: 'Raj Kumar',
      price: 450,
      status: 'shipped',
      date: '2024-01-12',
      paymentStatus: 'paid',
      shippingAddress: 'Delhi, Delhi',
      trackingId: 'TRK123456789',
      canCancel: false
    },
    {
      id: '#ORD-003',
      bookTitle: 'Organic Chemistry',
      buyer: 'Anjali Singh',
      price: 650,
      status: 'completed',
      date: '2024-01-08',
      paymentStatus: 'paid',
      shippingAddress: 'Bangalore, Karnataka',
      canCancel: false
    },
    {
      id: '#ORD-004',
      bookTitle: 'Physics Fundamentals',
      buyer: 'Vikash Gupta',
      price: 720,
      status: 'cancelled',
      date: '2024-01-10',
      paymentStatus: 'refunded',
      shippingAddress: 'Pune, Maharashtra',
      cancelledBy: 'buyer',
      canCancel: false
    }
  ]);

  const [recentSales] = useState([
    { book: 'Data Structures', price: 580, date: '2024-01-14', buyer: 'Sarah Khan' },
    { book: 'Computer Networks', price: 690, date: '2024-01-13', buyer: 'Arjun Patel' },
    { book: 'Database Systems', price: 750, date: '2024-01-11', buyer: 'Neha Reddy' },
    { book: 'Operating Systems', price: 620, date: '2024-01-09', buyer: 'Rohit Sharma' }
  ]);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleOrderAction = (orderId: string, action: string) => {
    console.log(`${action} order ${orderId}`);
    // Handle order actions
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'shipped': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Seller Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user?.fullName || 'Seller'}! Manage your books and orders</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Earnings</p>
                <p className="text-2xl font-bold text-green-600">₹{stats.totalEarnings.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <i className="ri-money-rupee-circle-line text-2xl text-green-600"></i>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Books Listed</p>
                <p className="text-2xl font-bold text-blue-600">{stats.totalBooks}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <i className="ri-book-line text-2xl text-blue-600"></i>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Listings</p>
                <p className="text-2xl font-bold text-purple-600">{stats.activeListings}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <i className="ri-store-line text-2xl text-purple-600"></i>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Pending Orders</p>
                <p className="text-2xl font-bold text-orange-600">{stats.pendingOrders}</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <i className="ri-time-line text-2xl text-orange-600"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm border mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { key: 'overview', label: 'Overview', icon: 'ri-dashboard-line' },
                { key: 'orders', label: 'Orders', icon: 'ri-shopping-bag-line' },
                { key: 'listings', label: 'My Listings', icon: 'ri-book-open-line' },
                { key: 'analytics', label: 'Analytics', icon: 'ri-bar-chart-line' }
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
                  {/* Recent Sales */}
                  <div className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-medium text-gray-900">Recent Sales</h3>
                      <Link href="/seller-dashboard?tab=orders" className="text-blue-600 hover:text-blue-700 text-sm cursor-pointer">
                        View All
                      </Link>
                    </div>
                    <div className="space-y-3">
                      {recentSales.map((sale, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium text-gray-900">{sale.book}</p>
                            <p className="text-sm text-gray-600">Sold to {sale.buyer}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-green-600">₹{sale.price}</p>
                            <p className="text-xs text-gray-500">{sale.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                      <Link href="/sell" className="block w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors text-center cursor-pointer">
                        <i className="ri-add-line mr-2"></i>
                        List New Book
                      </Link>
                      <button className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors cursor-pointer">
                        <i className="ri-message-line mr-2"></i>
                        Messages ({stats.messageUnread})
                      </button>
                      <button className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors cursor-pointer">
                        <i className="ri-wallet-line mr-2"></i>
                        Withdraw Earnings
                      </button>
                    </div>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Total Views</p>
                        <p className="text-xl font-bold text-gray-900">{stats.totalViews}</p>
                      </div>
                      <i className="ri-eye-line text-2xl text-gray-400"></i>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Sold Books</p>
                        <p className="text-xl font-bold text-gray-900">{stats.soldBooks}</p>
                      </div>
                      <i className="ri-check-line text-2xl text-gray-400"></i>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Success Rate</p>
                        <p className="text-xl font-bold text-gray-900">85%</p>
                      </div>
                      <i className="ri-trophy-line text-2xl text-gray-400"></i>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-medium text-gray-900">Order Management</h3>
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <select className="pr-8 pl-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer">
                        <option>All Orders</option>
                        <option>Pending</option>
                        <option>Shipped</option>
                        <option>Completed</option>
                        <option>Cancelled</option>
                      </select>
                      <i className="ri-arrow-down-s-line absolute right-2 top-2.5 text-gray-400 pointer-events-none"></i>
                    </div>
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

                      <div className="grid md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Buyer</p>
                          <p className="font-medium">{order.buyer}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Shipping Address</p>
                          <p className="font-medium">{order.shippingAddress}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Payment Status</p>
                          <p className={`font-medium ${order.paymentStatus === 'paid' ? 'text-green-600' : 'text-red-600'}`}>
                            {order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}
                          </p>
                        </div>
                      </div>

                      {order.trackingId && (
                        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                          <p className="text-sm text-blue-800">
                            <i className="ri-truck-line mr-2"></i>
                            Tracking ID: <span className="font-medium">{order.trackingId}</span>
                          </p>
                        </div>
                      )}

                      {order.status === 'cancelled' && (
                        <div className="mt-4 p-3 bg-red-50 rounded-lg">
                          <p className="text-sm text-red-800">
                            <i className="ri-error-warning-line mr-2"></i>
                            Order cancelled by {order.cancelledBy}
                          </p>
                        </div>
                      )}

                      <div className="mt-4 flex items-center space-x-3">
                        {order.status === 'pending' && (
                          <>
                            <button 
                              onClick={() => handleOrderAction(order.id, 'accept')}
                              className="bg-green-600 text-white px-4 py-2 rounded-md text-sm hover:bg-green-700 transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <i className="ri-check-line mr-1"></i>
                              Accept & Ship
                            </button>
                            <button 
                              onClick={() => handleOrderAction(order.id, 'reject')}
                              className="bg-red-600 text-white px-4 py-2 rounded-md text-sm hover:bg-red-700 transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <i className="ri-close-line mr-1"></i>
                              Reject Order
                            </button>
                          </>
                        )}
                        {order.status === 'shipped' && (
                          <button 
                            onClick={() => handleOrderAction(order.id, 'delivered')}
                            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <i className="ri-truck-line mr-1"></i>
                            Mark Delivered
                          </button>
                        )}
                        <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap">
                          <i className="ri-message-line mr-1"></i>
                          Contact Buyer
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Listings Tab */}
            {activeTab === 'listings' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-medium text-gray-900">My Book Listings</h3>
                  <Link href="/sell" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">
                    <i className="ri-add-line mr-2"></i>
                    Add New Book
                  </Link>
                </div>
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-book-line text-2xl text-gray-400"></i>
                  </div>
                  <p className="text-gray-600">Your book listings will appear here</p>
                </div>
              </div>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-6">Sales Analytics</h3>
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-bar-chart-line text-2xl text-gray-400"></i>
                  </div>
                  <p className="text-gray-600">Analytics dashboard coming soon</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}