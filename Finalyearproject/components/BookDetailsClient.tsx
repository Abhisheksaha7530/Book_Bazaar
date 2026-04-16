'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
    Star,
    Award,
    Package,
    BookOpen,
    ChevronLeft,
    ShoppingCart,
    MessageCircle,
} from 'lucide-react';
import Header from '@/components/Header';
import { useAuth } from '@/hook/useAuth';
import { logReadingHistory } from '@/utils/history'; // ✅ NEW

const BACKEND_URL =
    process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';

export interface Book {
    _id: string;
    title: string;
    author: string;
    isbn: string;
    language: string;
    subject: string;
    course: string;
    semester: string;
    price: number;
    originalPrice: number;
    condition: string;
    conditionDetails: string;
    description: string;
    features: string[];
    images: string[];
    seller: string;
    status: string;
    featured: boolean;
    averageRating: number;
    totalReviews: number;
}

interface Props {
    book: Book;
}

const BookDetailsClient: React.FC<Props> = ({ book }) => {
    const router = useRouter();
    const { user } = useAuth();

    const [selectedImage, setSelectedImage] = useState(0);
    const [isRenting, setIsRenting] = useState(false);
    const [isAddingToCart, setIsAddingToCart] = useState(false);

    // current userId (backend ke liye)
    const userId = useMemo(
        () =>
            user
                ? (user as any)._id ||
                (user as any).id ||
                (user as any).userId ||
                null
                : null,
        [user]
    );

    // 🔹 Reading history: page open होते ही "view" event
    useEffect(() => {
        if (!book._id) return;
        logReadingHistory({ userId, bookId: book._id, eventType: 'view' });
    }, [book._id, userId]);

    const discount =
        book.originalPrice > book.price
            ? Math.round((1 - book.price / book.originalPrice) * 100)
            : 0;

    // ✅ rentPerDay calculation same as backend (10% / day, min 10)
    const rentPerDay = useMemo(
        () => Math.max(Math.round(book.price * 0.1), 10),
        [book.price]
    );

    // --------- RENT HANDLER ---------
    const handleRentBook = async () => {
        try {
            if (!user) {
                router.push(`/login?redirect=/books/${book._id}`);
                return;
            }

            if (!userId) {
                alert('Unable to find your user id. Please login again.');
                router.push('/login');
                return;
            }

            if (book.status !== 'available') {
                alert('This book is not available for rent right now.');
                return;
            }

            const input = window.prompt(
                'For how many days do you want to rent this book?',
                '7'
            );
            if (!input) return;

            const rentalDays = parseInt(input, 10);
            if (!rentalDays || rentalDays <= 0) {
                alert('Please enter a valid number of days.');
                return;
            }

            setIsRenting(true);

            const res = await fetch(`${BACKEND_URL}/api/v1/rentals`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    bookId: book._id,
                    userId,
                    rentalDays,
                }),
            });

            if (!res.ok) {
                const errJson = await res.json().catch(() => null);
                const msg =
                    errJson?.message || 'Could not rent this book. Please try again.';
                throw new Error(msg);
            }

            const json = await res.json();
            const rental = json.data;

            const totalRent = rental?.totalRent ?? rentPerDay * rentalDays;

            // ✅ history me "rented" event
            logReadingHistory({
                userId,
                bookId: book._id,
                eventType: 'rented',
            });

            alert(
                `Book rented successfully!\n\nDays: ${rentalDays}\nRent per day: ₹${rentPerDay}\nTotal rent: ₹${totalRent}`
            );

            router.push('/my-rentals');
        } catch (err: any) {
            console.error('Rent book error:', err);
            alert(err.message || 'Something went wrong while renting this book.');
        } finally {
            setIsRenting(false);
        }
    };

    // ------- (OPTIONAL) ADD TO CART HANDLER -------
    const handleAddToCart = async () => {
        try {
            setIsAddingToCart(true);
            // TODO: yahan tum apna actual cart API call lagaoge
            alert('Add to cart logic to be implemented.');
        } finally {
            setIsAddingToCart(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            <div className="bg-white border-b sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 py-4">
                    <button
                        onClick={() => {
                            if (typeof window !== 'undefined' && window.history.length > 1) {
                                // 👉 agar user kisi page se aaya hai, wahi waapas le jao
                                router.back();
                            } else {
                                // 👉 direct open kiya hoga, to safe fallback
                                router.push('/browse');
                            }
                        }}
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5" />
                        <span className="font-medium">Back</span>
                    </button>

                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8">
                    {/* Left Column - Images */}
                    <div>
                        <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 sticky top-24">
                            <div className="aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden mb-4">
                                <img
                                    src={
                                        book.images && book.images.length > 0
                                            ? book.images[selectedImage]
                                            : '/images/book-placeholder.png'
                                    }
                                    alt={book.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {book.images && book.images.length > 1 && (
                                <div className="flex gap-2 overflow-x-auto pb-2">
                                    {book.images.map((img, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setSelectedImage(idx)}
                                            className={`w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === idx
                                                    ? 'border-blue-500 ring-2 ring-blue-200'
                                                    : 'border-gray-200 hover:border-gray-300'
                                                }`}
                                        >
                                            <img
                                                src={img}
                                                alt={`View ${idx + 1}`}
                                                className="w-full h-full object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column - Details */}
                    <div>
                        <div className="bg-white rounded-xl shadow-sm p-6 md:p-8">
                            <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900">
                                {book.title}
                            </h1>
                            <p className="text-lg md:text-xl text-gray-600 mb-4">
                                by {book.author}
                            </p>

                            {/* Rating */}
                            <div className="flex items-center gap-3 mb-6 pb-6 border-b">
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-5 h-5 ${i < Math.floor(book.averageRating)
                                                    ? 'fill-yellow-400 text-yellow-400'
                                                    : 'text-gray-300'
                                                }`}
                                        />
                                    ))}
                                </div>
                                <span className="text-lg font-semibold text-gray-900">
                                    {book.averageRating}
                                </span>
                                <span className="text-gray-500">
                                    ({book.totalReviews} reviews)
                                </span>
                            </div>

                            {/* Price */}
                            <div className="mb-6 p-5 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                                <div className="flex items-baseline gap-3 mb-2">
                                    <span className="text-4xl md:text-5xl font-bold text-gray-900">
                                        ₹{book.price}
                                    </span>
                                    {discount > 0 && (
                                        <>
                                            <span className="text-xl text-gray-500 line-through">
                                                ₹{book.originalPrice}
                                            </span>
                                            <span className="text-lg font-semibold text-green-600 bg-green-100 px-3 py-1 rounded-lg">
                                                {discount}% OFF
                                            </span>
                                        </>
                                    )}
                                </div>
                                {discount > 0 && (
                                    <p className="text-sm text-gray-600">
                                        You save ₹{book.originalPrice - book.price}
                                    </p>
                                )}
                            </div>

                            {/* Quick Info Grid */}
                            <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b">
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-blue-100 rounded-lg">
                                        <Package className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1">Condition</p>
                                        <p className="font-semibold text-gray-900">
                                            {book.condition}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-green-100 rounded-lg">
                                        <BookOpen className="w-5 h-5 text-green-600" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1">Subject</p>
                                        <p className="font-semibold text-gray-900">
                                            {book.subject}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-purple-100 rounded-lg">
                                        <Award className="w-5 h-5 text-purple-600" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1">Course</p>
                                        <p className="font-semibold text-gray-900">
                                            {book.course}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-orange-100 rounded-lg">
                                        <BookOpen className="w-5 h-5 text-orange-600" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1">Semester</p>
                                        <p className="font-semibold text-gray-900">
                                            Semester {book.semester}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3 mb-4">
                                <button
                                    onClick={handleAddToCart}
                                    disabled={isAddingToCart}
                                    className="flex-1 bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-200 disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    <ShoppingCart className="w-5 h-5" />
                                    {isAddingToCart ? 'Adding…' : 'Add to Cart'}
                                </button>
                                <button className="px-6 border-2 border-blue-600 text-blue-600 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
                                    <MessageCircle className="w-5 h-5" />
                                    Contact Seller
                                </button>
                            </div>

                            {/* Rent info + button */}
                            <div className="mb-6 p-4 border border-dashed border-blue-200 rounded-xl bg-blue-50/40">
                                <div className="flex items-center justify-between gap-3">
                                    <div>
                                        <p className="text-sm font-semibold text-gray-900">
                                            Prefer renting instead of buying?
                                        </p>
                                        <p className="text-xs text-gray-600 mt-1">
                                            Approx. rent{' '}
                                            <span className="font-semibold">₹{rentPerDay}</span> per
                                            day (calculated from book price).
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={handleRentBook}
                                        disabled={isRenting || book.status !== 'available'}
                                        className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg bg-white text-blue-600 border border-blue-600 hover:bg-blue-50 disabled:opacity-60 disabled:cursor-not-allowed"
                                    >
                                        {book.status !== 'available'
                                            ? 'Not available for rent'
                                            : isRenting
                                                ? 'Processing…'
                                                : 'Rent this book'}
                                    </button>
                                </div>
                            </div>

                            {/* Status Badges */}
                            <div className="flex items-center gap-2 flex-wrap">
                                <span
                                    className={`px-4 py-2 rounded-lg text-sm font-semibold ${book.status === 'available'
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-red-100 text-red-700'
                                        }`}
                                >
                                    {book.status === 'available'
                                        ? '✓ Available Now'
                                        : '✕ Sold Out'}
                                </span>
                                {book.featured && (
                                    <span className="px-4 py-2 rounded-lg text-sm font-semibold bg-yellow-100 text-yellow-700">
                                        ⭐ Featured Book
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Yahan tum apna existing Description / Specs / RecommendationSection
            jaisa bhi content hai, as-is rakh sakte ho */}
            </div>
        </div>
    );
};

export default BookDetailsClient;
