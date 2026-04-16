'use client';
import Head from 'next/head';
import Header from '../../components/Header';
import Link from 'next/link';
import { useState } from 'react';

export default function MySales() {
  const [activeTab, setActiveTab] = useState('all');
  
  const [salesData] = useState({
    totalEarnings: 23450,
    thisMonthEarnings: 4850,
    totalSold: 32,
    activeListing: 15,
    pendingOrders: 4
  });

  const [sales] = useState([
    {
      id: 'SALE-001',
      bookTitle: 'Introduction to Algorithms',
      bookImage: 'https://readdy.ai/api/search-image?query=Introduction%20to%20Algorithms%20textbook%20cover%20on%20clean%20white%20background%2C%20academic%20computer%20science%20book%20with%20professional%20design%2C%20clear%20typography%2C%20minimalist%20style&width=80&height=100&seq=1&orientation=portrait',
      buyer: 'Priya Sharma',
      salePrice: 800,
      originalPrice: 1200,
      commission: 40,
      netEarnings: 760,
      date: '2024-01-15',
      status: 'completed',
      paymentStatus: 'paid',
      deliveryDate: '2024-01-18',
      rating: 5,
      review: 'Great book condition, fast shipping!'
    },
    {
      id: 'SALE-002',
      bookTitle: 'Engineering Mathematics',
      bookImage: 'https://readdy.ai/api/search-image?query=Engineering%20Mathematics%20textbook%20cover%20on%20clean%20white%20background%2C%20academic%20mathematics%20book%20with%20geometric%20patterns%2C%20professional%20educational%20design&width=80&height=100&seq=2&orientation=portrait',
      buyer: 'Raj Kumar',
      salePrice: 450,
      originalPrice: 750,
      commission: 23,
      netEarnings: 427,
      date: '2024-01-12',
      status: 'shipped',
      paymentStatus: 'paid',
      trackingId: 'TRK123456789'
    },
    {
      id: 'SALE-003',
      bookTitle: 'Organic Chemistry',
      bookImage: 'https://readdy.ai/api/search-image?query=Organic%20Chemistry%20textbook%20cover%20on%20clean%20white%20background%2C%20academic%20chemistry%20book%20with%20molecular%20structure%20designs%2C%20professional%20educational%20book%20design&width=80&height=100&seq=3&orientation=portrait',
      buyer: 'Anjali Singh',
      salePrice: 650,
      originalPrice: 950,
      commission: 33,
      netEarnings: 617,
      date: '2024-01-08',
      status: 'pending',
      paymentStatus: 'paid'
    },
    {
      id: 'SALE-004',
      bookTitle: 'Physics Fundamentals',
      bookImage: 'https://readdy.ai/api/search-image?query=Physics%20textbook%20cover%20on%20clean%20white%20background%2C%20academic%20physics%20book%20with%20scientific%20diagrams%2C%20professional%20educational%20book%20design&width=80&height=100&seq=4&orientation=portrait',
      buyer: 'Vikash Gupta',
      salePrice: 720,
      originalPrice: 1100,
      commission: 36,
      netEarnings: 684,
      date: '2024-01-10',
      status: 'cancelled',
      paymentStatus: 'refunded',
      cancelReason: 'Buyer requested cancellation'
    }
  ]);

  const [monthlyStats] = useState([
    { month: 'Jan 2024', sales: 5, earnings: 4850 },
    { month: 'Dec 2023', sales: 7, earnings: 6200 },
    { month: 'Nov 2023', sales: 4, earnings: 3800 },
    { month: 'Oct 2023', sales: 8, earnings: 7100 },
    { month: 'Sep 2023', sales: 6, earnings: 5400 }
  ]);

  const filteredSales = sales.filter(sale => {
    if (activeTab === 'all') return true;
    return sale.status === activeTab;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'shipped': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleActionClick = (saleId: string, action: string) => {
    console.log(`${action} for sale ${saleId}`);
    // Handle different actions
  };

  return (
    <>
      <Head>
        <title>My Sales | BookHub</title>
      </Head>
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">My Sales</h1>
              <p className="text-gray-600">Track your book sales and earnings</p>
            </div>
            <Link href="/sell" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">
              <i className="ri-add-line mr-2"></i>
              List New Book
            </Link>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Earnings</p>
                <p className="text-2xl font-bold text-green-600">₹{salesData.totalEarnings.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <i className="ri-money-rupee-circle-line text-2xl text-green-600"></i>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">This Month</p>
                <p className="text-2xl font-bold text-blue-600">₹{salesData.thisMonthEarnings}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <i className="ri-calendar-line text-2xl text-blue-600"></i>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Books Sold</p>
                <p className="text-2xl font-bold text-purple-600">{salesData.totalSold}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <i className="ri-book-line text-2xl text-purple-600"></i>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Listings</p>
                <p className="text-2xl font-bold text-orange-600">{salesData.activeListing}</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <i className="ri-store-line text-2xl text-orange-600"></i>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Pending Orders</p>
                <p className="text-2xl font-bold text-red-600">{salesData.pendingOrders}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <i className="ri-time-line text-2xl text-red-600"></i>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sales History */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="border-b border-gray-200">
                <div className="flex items-center justify-between p-6">
                  <h2 className="text-lg font-medium text-gray-900">Sales History</h2>
                  <div className="relative">
                    <select className="pr-8 pl-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer">
                      <option>All Time</option>
                      <option>This Month</option>
                      <option>Last 3 Months</option>
                      <option>Last 6 Months</option>
                    </select>
                    <i className="ri-arrow-down-s-line absolute right-2 top-2.5 text-gray-400 pointer-events-none"></i>
                  </div>
                </div>
                
                {/* Tab Navigation */}
                <nav className="flex space-x-8 px-6">
                  {[
                    { key: 'all', label: 'All Sales', count: sales.length },
                    { key: 'completed', label: 'Completed', count: sales.filter(s => s.status === 'completed').length },
                    { key: 'shipped', label: 'Shipped', count: sales.filter(s => s.status === 'shipped').length },
                    { key: 'pending', label: 'Pending', count: sales.filter(s => s.status === 'pending').length },
                    { key: 'cancelled', label: 'Cancelled', count: sales.filter(s => s.status === 'cancelled').length }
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
                      {tab.label} ({tab.count})
                    </button>
                  ))}
                </nav>
              </div>

              <div className="p-6">
                <div className="space-y-4">
                  {filteredSales.map((sale) => (
                    <div key={sale.id} className="border rounded-lg p-4">
                      <div className="flex items-center space-x-4">
                        <img
                          src={sale.bookImage}
                          alt={sale.bookTitle}
                          className="w-16 h-20 object-cover rounded"
                        />
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-medium text-gray-900">{sale.bookTitle}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(sale.status)}`}>
                              {sale.status.charAt(0).toUpperCase() + sale.status.slice(1)}
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-3">
                            <div>
                              <p className="text-gray-600">Buyer</p>
                              <p className="font-medium">{sale.buyer}</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Sale Price</p>
                              <p className="font-medium text-green-600">₹{sale.salePrice}</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Commission</p>
                              <p className="font-medium text-red-600">-₹{sale.commission}</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Net Earnings</p>
                              <p className="font-medium text-green-600">₹{sale.netEarnings}</p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center space-x-4">
                              <span className="text-gray-500">Sale Date: {sale.date}</span>
                              {sale.trackingId && (
                                <span className="text-blue-600">Tracking: {sale.trackingId}</span>
                              )}
                              {sale.deliveryDate && (
                                <span className="text-green-600">Delivered: {sale.deliveryDate}</span>
                              )}
                            </div>
                          </div>

                          {sale.review && (
                            <div className="mt-3 p-3 bg-yellow-50 rounded-lg">
                              <div className="flex items-center space-x-2 mb-1">
                                <div className="flex items-center">
                                  {[...Array(5)].map((_, i) => (
                                    <i
                                      key={i}
                                      className={`ri-star-${i < sale.rating! ? 'fill' : 'line'} text-yellow-400 text-xs`}
                                    ></i>
                                  ))}
                                </div>
                                <span className="text-xs font-medium">Buyer Review</span>
                              </div>
                              <p className="text-sm text-gray-700">"{sale.review}"</p>
                            </div>
                          )}

                          {sale.cancelReason && (
                            <div className="mt-3 p-3 bg-red-50 rounded-lg">
                              <p className="text-sm text-red-800">
                                <i className="ri-error-warning-line mr-2"></i>
                                {sale.cancelReason}
                              </p>
                            </div>
                          )}

                          {/* Action Buttons */}
                          <div className="mt-4 flex items-center space-x-3">
                            {sale.status === 'pending' && (
                              <button 
                                onClick={() => handleActionClick(sale.id, 'accept')}
                                className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors cursor-pointer whitespace-nowrap"
                              >
                                Accept & Ship
                              </button>
                            )}
                            {sale.status === 'shipped' && (
                              <button 
                                onClick={() => handleActionClick(sale.id, 'delivered')}
                                className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                              >
                                Mark Delivered
                              </button>
                            )}
                            <button 
                              onClick={() => handleActionClick(sale.id, 'message')}
                              className="border border-gray-300 text-gray-700 px-3 py-1 rounded text-sm hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <i className="ri-message-line mr-1"></i>
                              Contact Buyer
                            </button>
                            <button 
                              onClick={() => handleActionClick(sale.id, 'details')}
                              className="text-blue-600 hover:text-blue-700 text-sm cursor-pointer whitespace-nowrap"
                            >
                              View Details
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {filteredSales.length === 0 && (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <i className="ri-file-list-line text-2xl text-gray-400"></i>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No sales found</h3>
                    <p className="text-gray-600 mb-4">No sales match the selected filter</p>
                    <Link href="/sell" className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">
                      List a Book
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Monthly Performance */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-medium text-gray-900">Monthly Performance</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {monthlyStats.map((month, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{month.month}</p>
                        <p className="text-sm text-gray-600">{month.sales} sales</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-green-600">₹{month.earnings}</p>
                        <p className="text-xs text-gray-500">avg ₹{Math.round(month.earnings / month.sales)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border mt-6">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-medium text-gray-900">Quick Actions</h2>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  <Link href="/sell" className="block w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors text-center cursor-pointer">
                    <i className="ri-add-line mr-2"></i>
                    List New Book
                  </Link>
                  <Link href="/seller-dashboard" className="block w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors text-center cursor-pointer">
                    <i className="ri-dashboard-line mr-2"></i>
                    Go to Dashboard
                  </Link>
                  <button className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors cursor-pointer">
                    <i className="ri-download-line mr-2"></i>
                    Export Sales Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}