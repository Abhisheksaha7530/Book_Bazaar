'use client';

import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useAuth } from '@/hook/useAuth';

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';

type OrderStatus =
  | 'placed'
  | 'paid'
  | 'packed'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

interface OrderItem {
  // backend se kabhi-kabhi sirf id bhi aa sakti hai, isliye union
  book:
    | {
        _id?: string;
        title?: string;
        author?: string;
        images?: string[];
        price?: number;
      }
    | string;
  quantity: number;
  price: number;
}

interface StatusHistory {
  status: OrderStatus;
  note?: string;
  changedAt?: string;
}

interface Order {
  _id: string;
  buyer: string;
  items: OrderItem[];
  subtotalAmount: number;
  shippingAmount: number;
  totalAmount: number;
  paymentMethod: 'COD' | 'ONLINE';
  paymentStatus?: 'pending' | 'paid' | 'failed' | 'refunded';
  status: OrderStatus;
  statusHistory?: StatusHistory[];
  createdAt?: string;
  updatedAt?: string;
}

export default function MyOrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const userId =
    user && ((user as any)._id || (user as any).id || (user as any).userId);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    async function loadOrders() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          `${BACKEND_URL}/api/v1/orders/my?userId=${userId}`,
          { cache: 'no-store' }
        );

        if (!res.ok) {
          throw new Error('Failed to load orders');
        }

        const json = await res.json();
        setOrders(json.data || []);
      } catch (err) {
        console.error('Error loading orders:', err);
        setError('Something went wrong while loading your orders.');
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, [userId]);

  const formatDateTime = (value?: string) => {
    if (!value) return '-';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return '-';
    return d.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const statusSteps: OrderStatus[] = [
    'placed',
    'paid',
    'packed',
    'shipped',
    'delivered',
  ];

  const statusLabel: Record<OrderStatus, string> = {
    placed: 'Order placed',
    paid: 'Payment received',
    packed: 'Packed',
    shipped: 'Shipped',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'shipped':
      case 'packed':
      case 'paid':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'cancelled':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <>
      <Head>
        <title>My Orders | BookHub</title>
      </Head>
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-10">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-8">
          </div>
          <Footer />
          </>
        );
      }
            <p className="text-gray-600 text-sm md:text-base mt-1">
              Track your orders, payment status and delivery updates.
            </p>
          </div>

          <div className="flex gap-3">
            <Link
              href="/browse"
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 cursor-pointer whitespace-nowrap"
            >
              Browse Books
            </Link>
            <Link
              href="/cart"
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 cursor-pointer whitespace-nowrap"
            >
              Go to Cart
            </Link>
          </div>
        </div>

        {/* Not logged in */}
        {!userId && !loading && (
          <div className="bg-white border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-yellow-800">
              You are not logged in. Please sign in to see your orders.
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-white border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {/* Loading / empty / list */}
        {loading ? (
          <div className="bg-white border rounded-lg p-8 flex flex-col items-center justify-center">
            <div className="w-10 h-10 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mb-3" />
            <p className="text-gray-600 text-sm">Loading your orders…</p>
          </div>
        ) : !orders.length ? (
          <div className="bg-white border rounded-lg p-10 text-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📦</span>
            </div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              No orders yet
            </h2>
            <p className="text-gray-600 text-sm mb-6">
              Once you place an order, it will show up here with full tracking.
            </p>
            <Link
              href="/browse"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
            >
              Start shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map(order => {
              const paymentStatus = (order.paymentStatus || 'pending')
                .toString()
                .toUpperCase();

              return (
                <div
                  key={order._id}
                  className="bg-white border border-gray-200 rounded-xl p-4 md:p-5 shadow-sm"
                >
                  {/* Top row */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                    <div>
                      <div className="text-xs text-gray-500">
                        Order ID:{' '}
                        <span className="font-mono">
                          {order._id.slice(-8).toUpperCase()}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        Placed on:{' '}
                        <span className="font-medium">
                          {formatDateTime(order.createdAt)}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={
                          'inline-flex items-center px-3 py-1 text-xs font-medium rounded-full border ' +
                          getStatusBadge(order.status)
                        }
                      >
                        {statusLabel[order.status]}
                      </span>

                      <span className="text-xs text-gray-500">
                        Payment:{' '}
                        <span className="font-semibold text-gray-800">
                          {order.paymentMethod === 'COD'
                            ? 'Cash on Delivery'
                            : 'Online'}{' '}
                          · {paymentStatus}
                        </span>
                      </span>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="divide-y divide-gray-100 mb-4">
                    {order.items.map((item, idx) => {
                      const book =
                        typeof item.book === 'string' ? {} : item.book || {};

                      const img =
                        Array.isArray(book.images) && book.images.length > 0
                          ? book.images[0]
                          : '/images/book-placeholder.png';

                      const bookId =
                        typeof item.book === 'string'
                          ? item.book
                          : book._id || '';

                      const title =
                        book.title || `Book ${idx + 1}`;

                      return (
                        <div
                          key={idx}
                          className="py-3 flex items-start gap-3 md:gap-4"
                        >
                          <div className="w-14 h-18 md:w-16 md:h-20 rounded bg-gray-100 overflow-hidden flex-shrink-0">
                            <img
                              src={img}
                              alt={title}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <Link
                              href={bookId ? `/books/${bookId}` : '#'}
                              className="text-sm md:text-base font-medium text-gray-900 hover:text-blue-600 line-clamp-2 cursor-pointer"
                            >
                              {title}
                            </Link>
                            {book.author && (
                              <p className="text-xs text-gray-600 mt-0.5">
                                by {book.author}
                              </p>
                            )}
                            <p className="text-xs text-gray-500 mt-1">
                              Qty:{' '}
                              <span className="font-medium">
                                {item.quantity}
                              </span>
                            </p>
                          </div>

                          <div className="text-right text-sm">
                            <div className="font-semibold text-gray-900">
                              ₹{item.price * item.quantity}
                            </div>
                            <div className="text-xs text-gray-500">
                              ₹{item.price} each
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Price + tracking */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="text-sm text-gray-700">
                      <div>
                        Subtotal:{' '}
                        <span className="font-semibold">
                          ₹{order.subtotalAmount}
                        </span>
                      </div>
                      <div>
                        Shipping:{' '}
                        <span className="font-semibold">
                          ₹{order.shippingAmount}
                        </span>
                      </div>
                      <div className="mt-1">
                        Total:{' '}
                        <span className="font-bold text-gray-900">
                          ₹{order.totalAmount}
                        </span>
                      </div>
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-1 md:gap-2 text-[10px] md:text-xs text-gray-500 mb-1">
                        {statusSteps.map(step => (
                          <span key={step}>{statusLabel[step]}</span>
                        ))}
                      </div>
                      <div className="relative h-2 rounded-full bg-gray-100 overflow-hidden">
                        <div
                          className="absolute inset-y-0 left-0 bg-blue-500 transition-all"
                          style={{
                            width: (() => {
                              if (order.status === 'cancelled') return '0%';
                              const idx = statusSteps.indexOf(order.status);
                              if (idx === -1) return '10%';
                              const pct =
                                ((idx + 1) / statusSteps.length) * 100;
                              return `${pct}%`;
                            })(),
                          }}
                        />
                      </div>
                      {order.status === 'cancelled' && (
                        <p className="text-[11px] text-red-600 mt-1">
                          This order has been cancelled.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
