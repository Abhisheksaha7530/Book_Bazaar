// app/books/[id]/page.tsx  (SERVER COMPONENT - no "use client")

import BookDetailsClient, { Book } from '@/components/BookDetailsClient';
import { BookOpen, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';

interface PageProps {
  params: { id: string };
}

export default async function BookDetailsPage({ params }: PageProps) {
  const { id } = params;

  let book: Book | null = null;

  try {
    const res = await fetch(`${BACKEND_URL}/api/v1/book/${id}`, {
      cache: 'no-store'
    });

    if (res.ok) {
      const data = await res.json();
      book = (data.book || data) as Book;
    } else {
      console.error('Failed to fetch book:', await res.text());
    }
  } catch (err) {
    console.error('Error fetching book on server:', err);
  }

  if (!book) {
    // Not found UI (server side)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="w-20 h-20 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2 text-gray-900">
            Book not found
          </h2>
          <p className="text-gray-600 mb-6">
            The book you're looking for doesn't exist or has been removed.
          </p>
          <Link
            href="/books"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Books
          </Link>
        </div>
      </div>
    );
  }

  // Actual page content rendered by client component
  return <BookDetailsClient book={book} />;
}

/**
 * ❗IMPORTANT for `output: 'export'`
 * Dynamic route ko generateStaticParams dena hi padega.
 * Yahan hum empty array return kar rahe hain,
 * jisse build ke time koi pre-render nahi hoga,
 * lekin dev mode me route kaam karega.
 */
export function generateStaticParams() {
  return [];
}
