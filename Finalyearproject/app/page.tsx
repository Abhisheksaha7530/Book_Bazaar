'use client';

import Head from 'next/head';
import { useState, useEffect, useRef } from 'react';
import Header from '../components/Header';
import Link from 'next/link';
import Footer from '../components/Footer';
import RecommendationSection, { Book } from '../components/RecommendationSection';
import TestimonialSlider from '../components/TestimonialSlider';

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';

export default function Home() {
  const featuredBooks = [
    {
      title: 'Featured Collections',
      desc: 'Handpicked second-hand textbooks that students loved the most.',
      image:
        'https://i0.wp.com/1.bp.blogspot.com/-_NBiPwf5f5w/XzChm5C08yI/AAAAAAAAers/idOk5ejq_8QidvGfTVA0Y0-r5Ne-T9wzQCLcBGAsYHQ/s1600/image0.jpeg?ssl=1',
      ctaLabel: 'Browse Collections',
      ctaHref: '/browse',
    },
    {
      title: 'Coraline',
      desc: 'Chill storybooks and novels to unwind between hectic study days.',
      image:
        'https://1.bp.blogspot.com/-Ate6bsalPiM/Xwcypv7kSMI/AAAAAAAAK9w/gILzUVBVkLYFtdjHRrx5Tevs6mSahWlrQCLcBGAsYHQ/s1600/coraline.png',
      ctaLabel: 'Find Story Books',
      ctaHref: '/browse?category=novels',
    },
    {
      title: 'Exam Essentials',
      desc: 'Curated exam-focused material: PYQs, guides, and reference books.',
      image:
        'https://i0.wp.com/retipatia.com/wp-content/uploads/2021/09/expiracao-01-scaled.jpg?fit=2560%2C2560&ssl=1',
      ctaLabel: 'View Exam Shelf',
      ctaHref: '/resources',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(1);

  // ✅ YOUTUBE SCROLL AUTOPLAY
  const [videoActive, setVideoActive] = useState(false);
  const videoSectionRef = useRef<HTMLDivElement | null>(null);

  // ✅ AI RECOMMENDATIONS state
  const [allBooks, setAllBooks] = useState<Book[]>([]);

  // ✅ AI SECTION CURSOR-GLOW ANIMATION STATE
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const section = videoSectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setVideoActive(entry.isIntersecting);
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // ✅ BACKEND SE BOOKS FETCH
  useEffect(() => {
    async function loadBooks() {
      try {
        const res = await fetch(`${BACKEND_URL}/api/v1/book/`, {
          cache: 'no-store',
        });
        if (!res.ok) {
          console.warn('Home: failed to fetch books');
          return;
        }
        const data = await res.json();
        const booksArr = Array.isArray(data) ? data : data.books || [];
        const books = booksArr.map((doc: any) => ({
          ...doc,
          id: typeof doc._id === 'string' ? doc._id : String(doc._id),
          _id: typeof doc._id === 'string' ? doc._id : String(doc._id),
        }));
        setAllBooks(books);
      } catch (error) {
        console.warn('Home: error while fetching books', error);
      }
    }
    loadBooks();
  }, []);

  // ✅ Cursor glow for full AI section
  const handleAiMouseMove = (e: any) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursorPos({ x, y });
  };

  return (
    <>
      <Head>
        <link
          href="https://cdn.jsdelivr.net/npm/remixicon@4.3.0/fonts/remixicon.css"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;500;700;900&display=swap"
        />
      </Head>

      <div
        className="min-h-screen w-full relative"
        style={{
          background: `linear-gradient(
            0deg,
            rgba(34, 193, 195, 0.94) 0%,
            rgba(95, 191, 153, 1) 28%,
            rgba(230, 149, 69, 0.95) 97%,
            rgba(253, 187, 45, 1) 100%
          )`,
        }}
      >
        <div className="absolute inset-0 bg-black/15 backdrop-blur-sm pointer-events-none" />

        <div className="relative z-10 flex flex-col min-h-screen">
          <Header />

          {/* ✅ HERO + SLIDER */}
          <section className="w-full flex items-center justify-center py-10 lg:py-16 min-h-[62vh]">
            <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                {/* LEFT */}
                <div className="max-w-xl">
                  <p className="uppercase tracking-[0.2em] text-xs md:text-sm text-white/90 mb-3">
                    Welcome to Book Bazaar
                  </p>

                  <h1 className="text-4xl md:text-5xl lg:text-[3.1rem] font-extrabold text-white leading-tight mb-4 drop-shadow-lg">
                    Buy & Sell <br /> Second-Hand Books
                  </h1>

                  <p className="text-base md:text-lg text-white/95 mb-6">
                    Connect with students, grab affordable textbooks, and access
                    free study materials.
                  </p>

                  <div className="flex flex-wrap gap-4 mb-5">
                    <Link
                      href="/browse"
                      className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
                    >
                      Browse Books
                    </Link>

                    <Link
                      href="/sell"
                      className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-700 transition"
                    >
                      Start Selling
                    </Link>
                  </div>

                  <p className="text-xs md:text-sm font-semibold text-white tracking-wide bg-black/30 px-3 py-1.5 rounded-full inline-block">
                    Reuse, save money, and help juniors get the right books.
                  </p>
                </div>

                {/* RIGHT: widened full-width slider */}
                <div className="w-full flex justify-end">
                  <div className="card-slider w-full flex justify-end overflow-visible">
                    {featuredBooks.map((book, idx) => (
                      <button
                        key={book.title}
                        onMouseEnter={() => setActiveIndex(idx)}
                        className={`item ${idx === activeIndex ? 'active' : 'inactive'
                          }`}
                        style={{ backgroundImage: `url(${book.image})` }}
                      >
                        <div className="item-desc">
                          <h3>{book.title}</h3>
                          <p>{book.desc}</p>
                          <Link
                            href={book.ctaHref}
                            className="mt-3 inline-block bg-white text-gray-900 px-3 py-1 rounded-full text-xs"
                          >
                            {book.ctaLabel}
                          </Link>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <main className="flex-1">
            {/* 🔹 AI RECOMMENDATIONS SECTION – animated gradient + cursor glow */}
            <section className="py-16">
              <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24">
                <div
                  className="relative animated-ai-bg rounded-3xl overflow-hidden"
                  onMouseMove={handleAiMouseMove}
                  style={
                    {
                      '--mx': `${cursorPos.x}%`,
                      '--my': `${cursorPos.y}%`,
                    } as any
                  }
                  data-ai-reco
                >
                  {/* Inner glass panel */}
                  <div className="relative z-10 p-6 sm:px-8 sm:py-8 lg:p-10 bg-white/70 backdrop-blur-md border border-white/40 rounded-3xl shadow-[0_18px_45px_rgba(0,0,0,0.25)]">
                    <div className="flex items-center justify-between mb-6 gap-3 flex-wrap">
                      <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600/90 text-white text-lg shadow-md">
                            {/* <i className="ri-brain-line" /> */}
                          </span>
                          Recommendations for You
                        </h2>
                        <p className="text-sm md:text-base text-gray-600 mt-1">
                          Smart picks based on what you and other students are
                          viewing, branches & semesters.
                        </p>
                      </div>
                      <Link
                        href="/browse"
                        className="text-sm md:text-base font-semibold text-blue-700 bg-blue-50 px-4 py-2 rounded-full hover:bg-blue-100 transition flex items-center gap-1 whitespace-nowrap"
                      >
                        View All Books
                        <i className="ri-arrow-right-line text-xs" />
                      </Link>
                    </div>

                    {/* Yahan AI cards render ho rahe hain */}
                    <RecommendationSection allBooks={allBooks} />
                  </div>
                </div>
              </div>
            </section>

            {/* ✅ FULL-WIDTH VIDEO SECTION */}
            <section className="py-20">
              <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 grid md:grid-cols-2 gap-12 items-center">
                <div className="max-w-xl">
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    See Book Bazaar in Action
                  </h2>
                  <p className="text-gray-800 mb-6">
                    Watch how students buy & sell books instantly with chat,
                    filters, and secure listings.
                  </p>
                </div>

                {/* ✅ AUTOPLAY YOUTUBE VIDEO */}
                <div className="relative w-full" ref={videoSectionRef}>
  <div className="absolute -inset-2 bg-white/40 blur-2xl rounded-3xl pointer-events-none" />

  <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl border border-white/20">
    <iframe
      className="w-full h-full object-cover aspect-video"
      src={
        videoActive
          ? 'https://www.youtube.com/embed/F0TzsDLuNfs?autoplay=1&mute=1&rel=0&controls=1'
          : 'https://www.youtube.com/embed/F0TzsDLuNfs?autoplay=0&mute=1&rel=0&controls=1'
      }
      title="Book Bazaar Demo Video"
      allow="autoplay; encrypted-media; picture-in-picture"
      allowFullScreen
    />
  </div>
</div>

              </div>
            </section>
          </main>

          <TestimonialSlider />
          <Footer />
        </div>
      </div>

      {/* ✅ GLOBAL STYLES */}
      <style jsx global>{`
        /* Slider styles */
        .card-slider {
          display: flex;
          gap: 18px;
          width: 100%;
          overflow-x: visible;
          justify-content: flex-end;
        }

        .card-slider .item {
          width: 130px;
          height: 340px;
          background-size: cover;
          background-position: center;
          border-radius: 22px;
          transition: all 0.45s ease;
          display: flex;
          align-items: flex-end;
          color: white;
          flex-shrink: 0;
          position: relative;
          overflow: hidden;
        }

        .card-slider .item::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0) 0%,
            rgba(0, 0, 0, 0.65) 100%
          );
          opacity: 0.95;
        }

        .card-slider .item.active {
          width: 390px;
          transform: translateY(-6px);
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.45);
        }

        .item-desc {
          position: relative;
          z-index: 1;
          padding: 16px;
        }

        /* 🔥 Animated gradient for AI section background + cursor glow */
        .animated-ai-bg {
          position: relative;
          border-radius: 1.75rem;
          isolation: isolate;
        }

        .animated-ai-bg::before {
          content: '';
          position: absolute;
          inset: -40px;
          background:
            radial-gradient(
              circle at var(--mx, 50%) var(--my, 50%),
              rgba(255, 255, 255, 0.7),
              transparent 55%
            ),
            linear-gradient(
              120deg,
              rgba(34, 193, 195, 0.95),
              rgba(95, 191, 153, 0.98),
              rgba(230, 149, 69, 0.98),
              rgba(253, 187, 45, 0.95)
            );
          background-size: 220% 220%;
          animation: gradientShift 16s ease-in-out infinite;
          filter: blur(8px);
          opacity: 0.98;
          z-index: 0;
        }

        .animated-ai-bg::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 1.75rem;
          border: 1px solid rgba(255, 255, 255, 0.65);
          box-shadow:
            0 0 0 1px rgba(255, 255, 255, 0.4),
            0 28px 80px rgba(0, 0, 0, 0.45);
          z-index: 0;
        }

        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        /* 🎨 AI Recommendation cards – render + cursor-follow shine */
        .ai-reco-card {
          position: relative;
          border-radius: 1.25rem;
          overflow: hidden;
          background: radial-gradient(
            circle at top left,
            rgba(255, 255, 255, 0.9),
            rgba(248, 250, 252, 0.95)
          );
          box-shadow:
            0 14px 30px rgba(15, 23, 42, 0.18),
            0 0 0 1px rgba(255, 255, 255, 0.7);
          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease,
            border 0.25s ease,
            background 0.25s ease;
          cursor: pointer;
          transform-style: preserve-3d;
        }

        .ai-reco-card::before {
          content: '';
          position: absolute;
          inset: -40%;
          background:
            radial-gradient(
              circle at var(--px, 50%) var(--py, 0%),
              rgba(255, 255, 255, 0.9),
              transparent 55%
            ),
            conic-gradient(
              from 180deg,
              rgba(34, 193, 195, 0.18),
              rgba(95, 191, 153, 0.22),
              rgba(230, 149, 69, 0.22),
              rgba(253, 187, 45, 0.2),
              rgba(34, 193, 195, 0.18)
            );
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: 0;
        }

        .ai-reco-card:hover {
          transform: translateY(-6px) scale(1.01);
          box-shadow:
            0 22px 55px rgba(15, 23, 42, 0.26),
            0 0 0 1px rgba(148, 163, 184, 0.45);
        }

        .ai-reco-card:hover::before {
          opacity: 1;
        }

        .ai-reco-card-content {
          position: relative;
          z-index: 1;
        }
      `}</style>
    </>
  );
}
