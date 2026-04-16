'use client';
import Head from 'next/head';
import Header from '../../components/Header';
import { useState, useEffect } from 'react';

export default function OrderTracking() {
  const [trackingId, setTrackingId] = useState('');
  const [orderData, setOrderData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // Sample order data
  const sampleOrders: { [key: string]: any } = {
    'TRK123456789': {
      id: '#ORD-001',
      bookTitle: 'Introduction to Machine Learning',
      seller: 'Raj Kumar',
      buyer: 'Priya Sharma',
      price: 750,
      orderDate: '2024-01-12',
      status: 'delivered',
      deliveredDate: '2024-01-16',
      trackingHistory: [
        {
          date: '2024-01-12',
          time: '10:30 AM',
          status: 'Order Placed',
          description: 'Order confirmed and payment received',
          location: 'BookHub Platform',
          icon: 'ri-check-line',
          color: 'text-green-600'
        },
        {
          date: '2024-01-12',
          time: '03:15 PM',
          status: 'Seller Accepted',
          description: 'Seller has accepted your order and preparing for shipment',
          location: 'Mumbai, Maharashtra',
          icon: 'ri-user-check-line',
          color: 'text-blue-600'
        },
        {
          date: '2024-01-13',
          time: '11:00 AM',
          status: 'Shipped',
          description: 'Package picked up and in transit',
          location: 'Mumbai Distribution Center',
          icon: 'ri-truck-line',
          color: 'text-orange-600'
        },
        {
          date: '2024-01-14',
          time: '02:30 PM',
          status: 'In Transit',
          description: 'Package reached sorting facility',
          location: 'Delhi Hub',
          icon: 'ri-map-pin-line',
          color: 'text-purple-600'
        },
        {
          date: '2024-01-15',
          time: '09:45 AM',
          status: 'Out for Delivery',
          description: 'Package out for delivery to your address',
          location: 'Delhi Local Office',
          icon: 'ri-motorbike-line',
          color: 'text-yellow-600'
        },
        {
          date: '2024-01-16',
          time: '04:20 PM',
          status: 'Delivered',
          description: 'Package delivered successfully. Thank you for choosing BookHub!',
          location: 'Delhi, Delhi - 110001',
          icon: 'ri-home-line',
          color: 'text-green-600'
        }
      ],
      shippingAddress: {
        name: 'Priya Sharma',
        address: '123, Student Hostel, Delhi University',
        city: 'Delhi',
        state: 'Delhi',
        pincode: '110001',
        phone: '+91 98765 43210'
      }
    },
    'TRK987654321': {
      id: '#ORD-002',
      bookTitle: 'Digital Signal Processing',
      seller: 'Arjun Patel',
      buyer: 'Sneha Reddy',
      price: 580,
      orderDate: '2024-01-15',
      status: 'shipped',
      expectedDelivery: '2024-01-19',
      trackingHistory: [
        {
          date: '2024-01-15',
          time: '09:20 AM',
          status: 'Order Placed',
          description: 'Order confirmed and payment received',
          location: 'BookHub Platform',
          icon: 'ri-check-line',
          color: 'text-green-600'
        },
        {
          date: '2024-01-15',
          time: '02:45 PM',
          status: 'Seller Accepted',
          description: 'Seller has accepted your order and preparing for shipment',
          location: 'Bangalore, Karnataka',
          icon: 'ri-user-check-line',
          color: 'text-blue-600'
        },
        {
          date: '2024-01-16',
          time: '10:15 AM',
          status: 'Shipped',
          description: 'Package picked up and in transit',
          location: 'Bangalore Distribution Center',
          icon: 'ri-truck-line',
          color: 'text-orange-600'
        }
      ],
      shippingAddress: {
        name: 'Sneha Reddy',
        address: '456, Women Hostel, Hyderabad University',
        city: 'Hyderabad',
        state: 'Telangana',
        pincode: '500001',
        phone: '+91 87654 32109'
      }
    }
  };

  const handleTrackOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId.trim()) return;

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const order = sampleOrders[trackingId.toUpperCase()];
      setOrderData(order || null);
      setLoading(false);
    }, 1000);
  };

  const getStatusProgress = (status: string) => {
    const statusOrder = ['Order Placed', 'Seller Accepted', 'Shipped', 'In Transit', 'Out for Delivery', 'Delivered'];
    return statusOrder.indexOf(status);
  };

  return (
    <>
      <Head>
        <title>Order Tracking | BookHub</title>
      </Head>
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Track Your Order</h1>
          <p className="text-gray-600">Enter your tracking ID to see the current status of your book order</p>
        </div>

        {/* Search Form */}
        <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
          <form onSubmit={handleTrackOrder} className="flex gap-4">
            <div className="flex-1">
              <input
                type="text"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                placeholder="Enter Tracking ID (e.g., TRK123456789)"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              {loading ? (
                <i className="ri-loader-line animate-spin mr-2"></i>
              ) : (
                <i className="ri-search-line mr-2"></i>
              )}
              Track Order
            </button>
          </form>
          
          <div className="mt-4 text-sm text-gray-600">
            <p className="mb-2">Try these sample tracking IDs:</p>
            <div className="flex gap-4">
              <button 
                onClick={() => setTrackingId('TRK123456789')}
                className="text-blue-600 hover:text-blue-700 cursor-pointer"
              >
                TRK123456789 (Delivered)
              </button>
              <button 
                onClick={() => setTrackingId('TRK987654321')}
                className="text-blue-600 hover:text-blue-700 cursor-pointer"
              >
                TRK987654321 (In Transit)
              </button>
            </div>
          </div>
        </div>

        {/* Order Not Found */}
        {orderData === null && trackingId && !loading && (
          <div className="bg-white p-8 rounded-lg shadow-sm border text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-error-warning-line text-2xl text-red-600"></i>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Order Not Found</h3>
            <p className="text-gray-600 mb-4">
              We couldn't find an order with tracking ID: <strong>{trackingId}</strong>
            </p>
            <p className="text-sm text-gray-500">
              Please check your tracking ID and try again, or contact support if you need assistance.
            </p>
          </div>
        )}

        {/* Order Details */}
        {orderData && (
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Order Details</h2>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  orderData.status === 'delivered' ? 'bg-green-100 text-green-800' :
                  orderData.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {orderData.status.charAt(0).toUpperCase() + orderData.status.slice(1)}
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Book Information</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="text-gray-600">Title:</span> <span className="font-medium">{orderData.bookTitle}</span></p>
                    <p><span className="text-gray-600">Order ID:</span> <span className="font-medium">{orderData.id}</span></p>
                    <p><span className="text-gray-600">Seller:</span> <span className="font-medium">{orderData.seller}</span></p>
                    <p><span className="text-gray-600">Price:</span> <span className="font-medium text-green-600">₹{orderData.price}</span></p>
                    <p><span className="text-gray-600">Order Date:</span> <span className="font-medium">{orderData.orderDate}</span></p>
                    {orderData.expectedDelivery && (
                      <p><span className="text-gray-600">Expected Delivery:</span> <span className="font-medium">{orderData.expectedDelivery}</span></p>
                    )}
                    {orderData.deliveredDate && (
                      <p><span className="text-gray-600">Delivered On:</span> <span className="font-medium text-green-600">{orderData.deliveredDate}</span></p>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Shipping Address</h3>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p className="font-medium text-gray-900">{orderData.shippingAddress.name}</p>
                    <p>{orderData.shippingAddress.address}</p>
                    <p>{orderData.shippingAddress.city}, {orderData.shippingAddress.state} - {orderData.shippingAddress.pincode}</p>
                    <p>{orderData.shippingAddress.phone}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tracking Timeline */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Tracking History</h2>
              
              <div className="relative">
                {orderData.trackingHistory.map((event: any, index: number) => (
                  <div key={index} className="flex items-start space-x-4 pb-6 last:pb-0">
                    {/* Timeline Line */}
                    {index !== orderData.trackingHistory.length - 1 && (
                      <div className="absolute left-6 top-12 w-px h-16 bg-gray-200"></div>
                    )}
                    
                    {/* Status Icon */}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-white border-2 ${
                      event.status === 'Delivered' ? 'border-green-500 bg-green-50' :
                      event.status === 'Shipped' || event.status === 'In Transit' || event.status === 'Out for Delivery' ? 'border-blue-500 bg-blue-50' :
                      'border-gray-300 bg-gray-50'
                    } relative z-10`}>
                      <i className={`${event.icon} text-lg ${event.color}`}></i>
                    </div>

                    {/* Event Details */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-medium text-gray-900">{event.status}</h3>
                        <div className="text-sm text-gray-500">
                          {event.date} at {event.time}
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm mb-1">{event.description}</p>
                      <p className="text-xs text-gray-500 flex items-center">
                        <i className="ri-map-pin-line mr-1"></i>
                        {event.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Need Help?</h3>
                  <p className="text-sm text-gray-600">Contact seller or our support team for assistance</p>
                </div>
                <div className="flex space-x-3">
                  <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap">
                    <i className="ri-message-line mr-2"></i>
                    Contact Seller
                  </button>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">
                    <i className="ri-customer-service-line mr-2"></i>
                    Get Support
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}