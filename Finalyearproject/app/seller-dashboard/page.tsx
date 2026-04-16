'use client';

import Head from 'next/head';
import Header from '../../components/Header';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';

export default function SellerDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [stats, setStats] = useState({
    totalEarnings: 0,
    totalBooksListed: 0,
    activeListings: 0,
    pendingOrders: 0,
    soldBooks: 0,
    recentSales: [] as any[],
  });

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (!storedUser || !token) {
      setError('Please login as seller');
      setLoading(false);
      return;
    }

    const parsedUser = JSON.parse(storedUser);
    setUser(parsedUser);

    fetchSellerDashboard(token);
  }, []);

  const fetchSellerDashboard = async (token: string) => {
    try {
      setLoading(true);

      const res = await fetch(`${BACKEND_URL}/api/v1/seller/dashboard`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error('Failed to load seller dashboard');
      }

      const json = await res.json();
      setStats(json.data);
    } catch (err) {
      console.error(err);
      setError('Could not load seller dashboard');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'created':
      case 'processing':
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        {error}
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Seller Dashboard | BookHub</title>
      </Head>
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          Seller Dashboard
        </h1>
        <p className="text-gray-600 mb-8">
          Welcome back, {user?.fullName || 'Seller'}
        </p>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard label="Total Earnings" value={`₹${stats.totalEarnings}`} />
          <StatCard label="Books Listed" value={stats.totalBooksListed} />
          <StatCard label="Active Listings" value={stats.activeListings} />
          <StatCard label="Pending Orders" value={stats.pendingOrders} />
        </div>

        {/* TABS */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="border-b px-6">
            {['overview', 'orders'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 mr-6 border-b-2 ${
                  activeTab === tab
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500'
                }`}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <>
                <h3 className="font-semibold mb-4">Recent Sales</h3>
                <div className="space-y-3">
                  {stats.recentSales.length === 0 ? (
                    <p className="text-gray-500 text-sm">No sales yet</p>
                  ) : (
                    stats.recentSales.map((sale, i) => (
                      <div
                        key={i}
                        className="flex justify-between p-3 border rounded-lg"
                      >
                        <div>
                          <p className="font-medium">{sale.title}</p>
                          <p className="text-xs text-gray-500">
                            {new Date(sale.date).toLocaleDateString()}
                          </p>
                        </div>
                        <span className="text-green-600 font-semibold">
                          ₹{sale.amount}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}

            {activeTab === 'orders' && (
              <p className="text-gray-500">
                Orders management UI (next step)
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: any) {
  return (
    <div className="bg-white p-6 rounded-lg border shadow-sm">
      <p className="text-sm text-gray-600">{label}</p>
      <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
    </div>
  );
}
