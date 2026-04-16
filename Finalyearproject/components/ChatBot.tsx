'use client';

import React, { useEffect, useState } from 'react';
import { MessageCircle, X, Send, BookOpen, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { Book } from './RecommendationSection';

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';

type Sender = 'bot' | 'user';


interface ChatMessage {
  id: number;
  from: Sender;
  text: string;
  links?: { label: string; href: string }[];
}

const INITIAL_BOT_MESSAGE: ChatMessage = {
  id: 1,
  from: 'bot',
  text:
    'Hi 👋 I\'m the BookBazaar assistant.\n' +
    'You can ask things like:\n' +
    '• "DSA book for B.Tech CSE 3rd sem"\n' +
    '• "Operating Systems textbook"\n' +
    '• "Where can I get free notes / PYQs?"\n' +
    '• "Open browse page" or "show my cart"',
};

function normalize(str: string | undefined | null): string {
  return (str || '').toLowerCase();
}

/**
 * Smarter search:
 * - breaks query into tokens
 * - removes stopwords like "book", "for"
 * - adds small synonym expansions (programming -> coding, dsa, etc.)
 * - scores each book based on how many tokens match
 */
function searchBooks(query: string, books: Book[]): Book[] {
  const q = normalize(query);
  if (!q || !books.length) return [];

  const stopwords = new Set([
    'book',
    'books',
    'for',
    'of',
    'about',
    'the',
    'a',
    'an',
    'please',
    'need',
    'want',
    'any',
  ]);

  const baseTokens = q
    .split(/[^a-z0-9]+/g)
    .map((t) => t.trim())
    .filter((t) => t.length > 1 && !stopwords.has(t));

  const tokens: string[] = [];

  // add base tokens
  for (const t of baseTokens) {
    tokens.push(t);

    // simple synonym / related-word expansion
    if (t === 'programming' || t === 'program') {
      tokens.push('coding', 'dsa', 'data structure', 'data structures');
    }
    if (t === 'dsa') {
      tokens.push('data structure', 'data structures', 'algorithms');
    }
    if (t === 'os') {
      tokens.push('operating system');
    }
    if (t === 'math' || t === 'maths') {
      tokens.push('mathematics');
    }
    if (t === 'cse' || t === 'cs') {
      tokens.push('computer science');
    }
  }

  if (!tokens.length) return [];

  const scored: { book: Book; score: number }[] = [];

  const textOf = (b: Book) =>
    [
      b.title,
      b.author,
      b.subject,
      b.course,
      b.semester ? `sem ${b.semester}` : '',
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

  for (const b of books) {
    const text = textOf(b);
    let score = 0;

    // full query inside text => big bonus
    if (text.includes(q)) score += 8;

    for (const t of tokens) {
      if (!t) continue;
      if (text.includes(t)) score += 4;
    }

    // subject / course direct matches get extra weight
    const subj = normalize(b.subject);
    const course = normalize(b.course);
    for (const t of tokens) {
      if (subj === t || course === t) score += 3;
    }

    // rating as tiny plus
    score += (b.averageRating ?? 0) * 0.2;

    if (score > 0) {
      scored.push({ book: b, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.book);
}

function guessIntent(message: string) {
  const q = normalize(message);

  return {
    wantResources:
      q.includes('resource') ||
      q.includes('notes') ||
      q.includes('pyq') ||
      q.includes('question paper'),
    wantBrowse: q.includes('browse') || q.includes('all books'),
    wantCart: q.includes('cart') || q.includes('order'),
    wantRecommend:
      q.includes('suggest') ||
      q.includes('recommend') ||
      q.includes('best book'),
  };
}

const ChatBot: React.FC = () => {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [allBooks, setAllBooks] = useState<Book[]>([]);
  const [loadingBooks, setLoadingBooks] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    INITIAL_BOT_MESSAGE,
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);

    // 🔹 Global event listener so Footer buttons can open this chatbot
  useEffect(() => {
    const handler = () => setIsOpen(true);

    if (typeof window !== 'undefined') {
      window.addEventListener('bookbazaar-open-chat', handler);
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('bookbazaar-open-chat', handler);
      }
    };
  }, []);

  // load books in background
  useEffect(() => {
    async function loadBooks() {
      try {
        setLoadingBooks(true);
        const res = await fetch(`${BACKEND_URL}/api/v1/book/`, {
          cache: 'no-store',
        });
        if (!res.ok) {
          console.warn('ChatBot: failed to fetch books');
          return;
        }
        const data = await res.json();
        const arr: any[] = Array.isArray(data) ? data : data.books || [];

        const mapped: Book[] = arr.map((doc) => {
          const idStr =
            typeof doc._id === 'string' ? doc._id : String(doc._id);
          return {
            _id: idStr,
            id: idStr,
            title: doc.title ?? 'Untitled',
            author: doc.author ?? 'Unknown',
            subject: doc.subject,
            course: doc.course,
            semester: doc.semester,
            price: Number(doc.price ?? 0),
            originalPrice: Number(
              doc.originalPrice !== undefined
                ? doc.originalPrice
                : doc.price ?? 0
            ),
            condition: doc.condition,
            images: doc.images,
            status: doc.status,
            averageRating: doc.averageRating,
            totalReviews: doc.totalReviews,
          };
        });

        setAllBooks(mapped);
      } catch (e) {
        console.warn('ChatBot: error while fetching books', e);
      } finally {
        setLoadingBooks(false);
      }
    }

    loadBooks();
  }, []);

  const pushMessage = (msg: ChatMessage) => {
    setMessages((prev) => [...prev, msg]);
  };

  const handleUserMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const idUser = Date.now();
    pushMessage({ id: idUser, from: 'user', text: trimmed });
    setInput('');
    setSending(true);

    const reply = await buildBotReply(trimmed, allBooks);
    pushMessage({
      ...reply,
      id: idUser + 1,
    });

    setSending(false);
  };

  async function buildBotReply(
    userText: string,
    books: Book[]
  ): Promise<ChatMessage> {
    const intents = guessIntent(userText);

    // resources intent
    if (intents.wantResources) {
      return {
        from: 'bot',
        text:
          'For free study resources, notes and previous year papers, use the Resources page 👇',
        links: [{ label: 'Open Free Resources', href: '/resources' }],
      } as ChatMessage;
    }

    // browse intent
    if (intents.wantBrowse) {
      return {
        from: 'bot',
        text: 'To see all available books, open the Browse page 👇',
        links: [{ label: 'Go to Browse Books', href: '/browse' }],
      } as ChatMessage;
    }

    // cart intent
    if (intents.wantCart) {
      return {
        from: 'bot',
        text: 'You can view your cart here 👇',
        links: [{ label: 'View Cart', href: '/cart' }],
      } as ChatMessage;
    }

    // book search / keyword based recommendation
    if (books.length) {
      const matches = searchBooks(userText, books);

      if (matches.length > 0) {
        const top = matches.slice(0, 5);
        const first = top[0];

        const lines = [
          `I found ${top.length} matching book(s):`,
          ...top.map(
            (b, idx) =>
              `${idx + 1}. ${b.title} – ${b.author}${
                b.subject ? ` (${b.subject})` : ''
              } – ₹${b.price}`
          ),
          '',
          'You can open the most relevant book using the button below:',
        ];

        return {
          from: 'bot',
          text: lines.join('\n'),
          links: [
            {
              label: `View "${first.title}" details`,
              href: `/books/${first._id}`,
            },
            { label: 'Browse all matching books', href: '/browse' },
          ],
        } as ChatMessage;
      }
    }

    // generic "suggest something good" without clear keywords
    if (intents.wantRecommend && books.length) {
      const sorted = [...books].sort((a, b) => {
        const ra = a.averageRating ?? 0;
        const rb = b.averageRating ?? 0;
        if (rb !== ra) return rb - ra;
        return (a.price ?? 0) - (b.price ?? 0);
      });
      const best = sorted.slice(0, 3);
      const lines = [
        'Here are some top-rated books for you:',
        ...best.map(
          (b, idx) =>
            `${idx + 1}. ${b.title} – ${b.author} (⭐ ${
              b.averageRating ?? 0
            }) – ₹${b.price}`
        ),
      ];

      return {
        from: 'bot',
        text: lines.join('\n'),
        links: best.map((b) => ({
          label: `Open ${b.title}`,
          href: `/books/${b._id}`,
        })),
      } as ChatMessage;
    }

    // fallback reply
    return {
      from: 'bot',
      text:
        "I’m not sure I understood that.\n" +
        'Try asking like:\n' +
        '• "DSA book for 3rd sem CSE"\n' +
        '• "Operating Systems textbook"\n' +
        '• "Free notes or resources"',
    } as ChatMessage;
  }

  const handlePressEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!sending) handleUserMessage();
    }
  };

  const handleLinkClick = (href: string) => {
    router.push(href);
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-40 rounded-full w-14 h-14 bg-blue-600 shadow-lg flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer"
        aria-label="Open help chatbot"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white" />
        )}
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="px-4 py-3 bg-blue-600 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold text-sm">
                  BookBazaar Assistant
                </div>
                <div className="text-[11px] text-blue-100">
                  Ask me about books & resources
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-3 space-y-2 overflow-y-auto text-sm bg-gray-50">
            {loadingBooks && (
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
                <Loader2 className="w-3 h-3 animate-spin" />
                <span>Loading books for smarter answers…</span>
              </div>
            )}

            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${
                  m.from === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] px-3 py-2 rounded-2xl whitespace-pre-line ${
                    m.from === 'user'
                      ? 'bg-blue-600 text-white rounded-br-sm'
                      : 'bg-white text-gray-800 border rounded-bl-sm'
                  }`}
                >
                  {m.text}
                  {m.links && m.links.length > 0 && (
                    <div className="mt-2 flex flex-col gap-1">
                      {m.links.map((link, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleLinkClick(link.href)}
                          className={`text-xs font-medium text-left px-2 py-1 rounded-md border ${
                            m.from === 'user'
                              ? 'border-white/40 hover:bg-white/10'
                              : 'border-blue-600 text-blue-600 hover:bg-blue-50'
                          }`}
                        >
                          {link.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {sending && (
              <div className="flex justify-start">
                <div className="px-3 py-2 rounded-2xl bg-white border text-gray-500 text-xs">
                  Typing…
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t bg-white px-3 py-2 flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handlePressEnter}
              placeholder="Ask about any book or resource…"
              className="flex-1 border-none outline-none text-sm bg-transparent"
            />
            <button
              onClick={handleUserMessage}
              disabled={sending || !input.trim()}
              className="p-2 rounded-full bg-blue-600 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
