'use client';

import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useAuth } from '@/hook/useAuth'; // ✅ auth se direct user

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';

type RentalStatus = 'active' | 'returned' | 'late' | 'cancelled';

interface RentalBook {
  _id: string;
  title: string;
  author: string;
  price?: number;
}

interface Rental {
  _id: string;
  book: RentalBook | string;
  renter: string;
  rentPerDay: number;
  rentalDays: number;
  totalRent: number;
  status: RentalStatus;
  rentedAt?: string;
  dueDate?: string;
  returnedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export default function MyRentalsPage() {
  const { user } = useAuth(); // ✅ yahan se current user
  const userId =
    (user as any)?._id || (user as any)?.id || (user as any)?.userId || null;

  const [rentals, setRentals] = useState<Rental[]>([]);
  const [loading, setLoading] = useState(false);
  const [returningId, setReturningId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // ✅ user change hone par rentals fetch karo
  useEffect(() => {
    // user hi nahi hai -> rentals clear + loading false
    if (!userId) {
      setRentals([]);
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function loadRentals() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          `${BACKEND_URL}/api/v1/rentals/my?userId=${userId}`,
          { cache: 'no-store' }
        );

        if (!res.ok) {
          throw new Error('Failed to load rentals');
        }

        const json = await res.json();
        const list: Rental[] = json.data || [];

        if (!cancelled) {
          setRentals(list);
        }
      } catch (err) {
        console.error('Error loading rentals:', err);
        if (!cancelled) {
          setError('Something went wrong while loading your rentals.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadRentals();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  const formatDate = (value?: string) => {
    if (!value) return '-';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return '-';
    return d.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const getStatusStyles = (status: RentalStatus) => {
    switch (status) {
      case 'active':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'returned':
        return 'bg-green-50 text-green-700 border-green-100';
      case 'late':
        return 'bg-red-50 text-red-700 border-red-100';
      case 'cancelled':
        return 'bg-gray-100 text-gray-600 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  const handleReturn = async (rentalId: string) => {
    if (!window.confirm('Return this book now?')) return;

    try {
      setReturningId(rentalId);
      setError(null);

      const res = await fetch(
        `${BACKEND_URL}/api/v1/rentals/${rentalId}/return`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
        }
      );

      if (!res.ok) {
        throw new Error('Failed to return rental');
      }

      const json = await res.json();
      const { rental, lateDays, lateFee } = json.data;

      setRentals(prev =>
        prev.map(r => (r._id === rental._id ? { ...r, ...rental } : r))
      );

      if (lateDays > 0 && lateFee > 0) {
        alert(
          `Book returned.\nLate by ${lateDays} day(s).\nLate fee: ₹${lateFee}.`
        );
      } else {
        alert('Book returned successfully.');
      }
    } catch (err) {
      console.error('Return error:', err);
      setError('Could not return this book. Please try again.');
    } finally {
      setReturningId(null);
    }
  };

  return (
    <>
      <Head>
        <title>My Rentals | BookHub</title>
      </Head>
    <div className="min-h-screen bg-gray-50">
      {/* Yahan chahe to <Header /> include kar sakta hai */}
      <main className="max-w-6xl mx-auto px-4 py-8 md:py-10">
        {/* Page header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              My Rentals
            </h1>
            <p className="text-gray-600 text-sm md:text-base mt-1">
              Track the books you&apos;ve rented, due dates and status.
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

        {/* Not logged in message – sirf jab user hi nahi hai */}
        {!userId && !loading && (
          <div className="bg-white border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-yellow-800">
              You are not logged in. Please sign in so we can show your rentals.
            </p>
          </div>
        )}

        {error && (
          <div className="bg-white border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {/* Loading state */}
        {loading ? (
          <div className="bg-white border rounded-lg p-8 flex flex-col items-center justify-center">
            <div className="w-10 h-10 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mb-3" />
            <p className="text-gray-600 text-sm">Loading your rentals…</p>
          </div>
        ) : !rentals.length ? (
          // Empty state
          <div className="bg-white border rounded-lg p-10 text-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📚</span>
            </div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              No rentals yet
            </h2>
            <p className="text-gray-600 text-sm mb-6">
              When you rent a book, it will appear here with its status and due
              date.
            </p>
            <Link
              href="/browse"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
            >
              Start browsing books
            </Link>
          </div>
        ) : (
          // Rentals list
          <div className="space-y-4">
            {rentals.map(rental => {
              const book =
                typeof rental.book === 'string'
                  ? null
                  : (rental.book as RentalBook);

              return (
                <div
                  key={rental._id}
                  className="bg-white border border-gray-200 rounded-xl p-4 md:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 shadow-sm"
                >
                  {/* Left block */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="text-base md:text-lg font-semibold text-gray-900 truncate">
                          {book?.title || 'Book'}
                        </h2>
                        {book?.author && (
                          <p className="text-sm text-gray-600 mt-0.5">
                            by {book.author}
                          </p>
                        )}
                      </div>

                      <span
                        className={
                          'text-xs font-medium px-2.5 py-1 rounded-full border ' +
                          getStatusStyles(rental.status)
                        }
                      >
                        {rental.status === 'active' && 'Active'}
                        {rental.status === 'returned' && 'Returned'}
                        {rental.status === 'late' && 'Late return'}
                        {rental.status === 'cancelled' && 'Cancelled'}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-2 text-xs md:text-sm text-gray-600">
                      <div>
                        <span className="block text-gray-400">Rented on</span>
                        <span className="font-medium">
                          {formatDate(rental.rentedAt)}
                        </span>
                      </div>
                      <div>
                        <span className="block text-gray-400">Due date</span>
                        <span className="font-medium">
                          {formatDate(rental.dueDate)}
                        </span>
                      </div>
                      <div>
                        <span className="block text-gray-400">Days</span>
                        <span className="font-medium">
                          {rental.rentalDays} day
                          {rental.rentalDays > 1 ? 's' : ''}
                        </span>
                      </div>
                      {rental.status !== 'active' && (
                        <div>
                          <span className="block text-gray-400">
                            Returned on
                          </span>
                          <span className="font-medium">
                            {formatDate(rental.returnedAt)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right block */}
                  <div className="flex flex-col items-end gap-3 md:pl-6 border-t md:border-t-0 md:border-l border-gray-100 pt-3 md:pt-0">
                    <div className="text-right">
                      <div className="text-xs text-gray-500">
                        Rent per day
                      </div>
                      <div className="text-base md:text-lg font-semibold text-gray-900">
                        ₹{rental.rentPerDay}
                        <span className="text-xs text-gray-500 ml-1">/day</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        Total rent:{' '}
                        <span className="font-semibold text-gray-800">
                          ₹{rental.totalRent}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 justify-end">
                      {book && (
                        <Link
                          href={`/books/${book._id}`}
                          className="inline-flex items-center justify-center px-3 py-1.5 text-xs md:text-sm font-medium rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 cursor-pointer"
                        >
                          View book
                        </Link>
                      )}

                      {rental.status === 'active' && (
                        <button
                          type="button"
                          onClick={() => handleReturn(rental._id)}
                          disabled={returningId === rental._id}
                          className="inline-flex items-center justify-center px-3 py-1.5 text-xs md:text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                        >
                          {returningId === rental._id
                            ? 'Processing...'
                            : 'Return book'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Yahan chahe to <Footer /> bhi laga sakta hai */}
    </div>
      </>
    );
  }
