'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Star } from 'lucide-react';
import { fetchHistoryBookIds } from '@/utils/history';
import { useAuth } from '@/hook/useAuth';

// ---- Book type export, taaki doosri jagah (BookDetailsClient) import kar sako ----
export interface Book {
  _id: string;
  id: string;
  title: string;
  author: string;
  subject?: string;
  course?: string;
  semester?: string;
  price: number;
  originalPrice: number;
  condition: string;
  images: string[];
  status: 'available' | 'rented' | 'sold';
  isRentable: boolean;
  depositAmount?: number;
  rentPerDay?: number;
  currentlyRentedBy?: string | null;
  rentDueDate?: string | null;
  averageRating?: number;
  totalReviews?: number;
}

// ---- LocalStorage keys ----
const VIEW_HISTORY_KEY = 'book_view_history_v1';
const CURRENT_BOOK_KEY = 'current_book_id_v1';

// 🔹 Book view track karne ke liye – details page se call ho raha hai
export function trackBookView(bookId: string) {
  try {
    if (typeof window === 'undefined') return;

    // last viewed book id – currentBook ke liye
    localStorage.setItem(CURRENT_BOOK_KEY, String(bookId));

    // local fallback history list (agar backend history na bhi ho to UI chalti rahe)
    const raw = localStorage.getItem(VIEW_HISTORY_KEY);
    const list: string[] = raw ? JSON.parse(raw) : [];

    const idStr = String(bookId);
    const without = list.filter((id) => id !== idStr);
    const updated = [idStr, ...without].slice(0, 30); // max 30 ids

    localStorage.setItem(VIEW_HISTORY_KEY, JSON.stringify(updated));
  } catch (err) {
    console.warn('trackBookView error', err);
  }
}

// 🔹 Score function – yahan type correct rakho
function scoreBook(
  book: Book,
  historyIds: Set<string>,
  currentBook?: Book | null
): number {
  let score = 0;

  // 1) agar user ne pehle dekha hai
  if (historyIds.has(String(book._id))) score += 40;

  // 2) same subject
  if (book.subject && currentBook?.subject === book.subject) score += 25;

  // 3) same course
  if (book.course && currentBook?.course === book.course) score += 20;

  // 4) same semester
  if (
    book.semester &&
    currentBook?.semester &&
    String(book.semester) === String(currentBook.semester)
  ) {
    score += 10;
  }

  // 5) rating
  if (book.averageRating) {
    score += Math.min(book.averageRating, 5) * 2; // 0–10
  }

  // 6) available book ko thoda boost
  if (book.status === 'available') score += 5;

  // 7) thoda cheaper ho to +5
  if (book.price && currentBook?.price && book.price <= currentBook.price) {
    score += 5;
  }

  return score;
}

interface RecommendationSectionProps {
  allBooks: Book[];
  title?: string; // ab heading Home se aa rahi hai, yaha optional hai
}

const RecommendationSection: React.FC<RecommendationSectionProps> = ({
  allBooks,
}) => {
  const { user } = useAuth();

  const userId: string | null = user
    ? ((user as any)._id || (user as any).id || (user as any).userId || null)
    : null;

  const [currentBookId, setCurrentBookId] = useState<string | null>(null);

  // 🔹 backend / utils se history ids
  const [historyIds, setHistoryIds] = useState<string[]>([]);

  // 🔹 last viewed book id localStorage se lao
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const raw = localStorage.getItem(CURRENT_BOOK_KEY);
      if (raw) setCurrentBookId(raw);
    } catch (err) {
      console.warn('Error reading CURRENT_BOOK_KEY', err);
    }
  }, []);

  // 🔹 backend history se bookIds fetch karo (userId ke hisaab se)
  useEffect(() => {
    let mounted = true;

    async function loadHistory() {
      try {
        const ids = await fetchHistoryBookIds(userId || null);
        if (!mounted) return;

        if (Array.isArray(ids)) {
          // safety: sabko string bana do
          setHistoryIds(ids.map((id) => String(id)));
        } else {
          setHistoryIds([]);
        }
      } catch (err) {
        console.warn('Error fetching history ids', err);
        if (mounted) setHistoryIds([]);
      }
    }

    loadHistory();

    return () => {
      mounted = false;
    };
  }, [userId]);

  const recommended = useMemo(() => {
    if (!allBooks || allBooks.length === 0) return [];

    const currentBook =
      currentBookId
        ? allBooks.find((b) => String(b._id) === String(currentBookId)) ?? null
        : null;

    // 🔹 array → Set for fast lookup
    const historySet = new Set(historyIds.map((id) => String(id)));

    const withScores = allBooks
      .filter((b) => String(b._id) !== String(currentBookId))
      .map((b) => ({
        book: b,
        score: scoreBook(b, historySet, currentBook),
      }));

    // high score first
    withScores.sort((a, b) => b.score - a.score);

    const picked = withScores
      .filter((item) => item.score > 0)
      .map((item) => item.book);

    if (picked.length > 0) {
      return picked.slice(0, 6);
    }

    // fallback: koi history / score nahi → top rated / cheapest
    const fallback = [...allBooks].sort((a, b) => {
      const ra = a.averageRating ?? 0;
      const rb = b.averageRating ?? 0;
      if (rb !== ra) return rb - ra;
      return (a.price ?? 0) - (b.price ?? 0);
    });

    return fallback.slice(0, 6);
  }, [allBooks, currentBookId, historyIds]);

  // ❌ no data case – simple text, bg Home handle karega
  if (!recommended || recommended.length === 0) {
    return (
      <div className="text-sm text-gray-700">
        Start viewing or buying books to see personalised AI recommendations
        here.
      </div>
    );
  }

  // ✅ MAIN GRID – yaha cards par render graphic classes lage hain
  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {recommended.map((book) => {
          const img =
            book.images && book.images.length > 0
              ? book.images[0]
              : '/images/book-placeholder.png';

          const discount =
            book.originalPrice && book.originalPrice > book.price
              ? Math.round(
                  ((book.originalPrice - book.price) / book.originalPrice) *
                    100
                )
              : null;

          return (
            <Link
              key={String(book._id)}
              href={`/books/${book._id}`}
              className="block h-full"
            >
              <article className="ai-reco-card h-full flex flex-col">
                <div className="ai-reco-card-content flex flex-col h-full p-4">
                  {/* IMAGE / COVER */}
                  <div className="relative w-full pb-[140px] mb-3 overflow-hidden rounded-xl bg-slate-100">
                    <img
                      src={img}
                      alt={book.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />

                    {/* AI badge */}
                    <div className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-black/65 text-[10px] text-white px-2 py-1 backdrop-blur">
                      <i className="ri-sparkling-fill text-[11px] text-amber-300" />
                      <span>AI pick</span>
                    </div>

                    {/* Condition / discount badge */}
                    {(book.condition || discount) && (
                      <div className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-white/85 text-[10px] text-slate-800 px-2 py-1 shadow-sm">
                        {book.condition && (
                          <span className="font-medium">
                            {book.condition}
                          </span>
                        )}
                        {discount && (
                          <span className="text-emerald-600 font-semibold">
                            -{discount}%
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* TEXT CONTENT */}
                  <div className="flex-1 flex flex-col">
                    <h3 className="text-sm md:text-[15px] font-semibold text-slate-900 line-clamp-2">
                      {book.title}
                    </h3>

                    <p className="text-xs text-gray-600 mt-0.5 line-clamp-1">
                      {book.author}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-1 text-[10px]">
                      {book.subject && (
                        <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                          <i className="ri-book-2-line text-[11px]" />
                          <span className="line-clamp-1">{book.subject}</span>
                        </span>
                      )}
                      {book.course && (
                        <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">
                          <i className="ri-graduation-cap-line text-[11px]" />
                          <span className="line-clamp-1">{book.course}</span>
                        </span>
                      )}
                      {book.semester && (
                        <span className="inline-flex items-center gap-1 bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full">
                          <i className="ri-calendar-line text-[11px]" />
                          <span>Sem {book.semester}</span>
                        </span>
                      )}
                    </div>

                    {/* rating + price row */}
                    <div className="mt-3 flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">
                          {book.averageRating ?? 0}
                        </span>
                        <span className="text-[11px] text-gray-500">
                          ({book.totalReviews ?? 0})
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1 text-[11px] text-blue-600">
                        <i className="ri-flashlight-line text-[13px]" />
                        <span>Quick match</span>
                      </span>
                    </div>

                    <div className="mt-3 flex items-end justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold text-gray-900">
                          ₹{book.price}
                        </span>
                        {book.originalPrice &&
                          book.originalPrice > book.price && (
                            <span className="text-[11px] text-gray-500 line-through">
                              ₹{book.originalPrice}
                            </span>
                          )}
                      </div>

                      <span className="text-[11px] text-emerald-700 font-medium">
                        {book.status === 'available'
                          ? 'Available'
                          : book.status === 'rented'
                          ? 'Currently rented'
                          : 'Sold out'}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default RecommendationSection;
