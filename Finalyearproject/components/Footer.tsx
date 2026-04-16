'use client';

import Link from 'next/link';
import { useState } from 'react';

// Helper: open global chatbot
function openGlobalChat() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('bookbazaar-open-chat'));
  }
}

export default function Footer() {
  const [newsletter, setNewsletter] = useState('');

  // 🔵 NEW — Mailto newsletter system (from first code)
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (typeof window !== 'undefined') {
      try {
        const subject = encodeURIComponent('Newsletter Subscription');
        const body = encodeURIComponent(
          `please registered my mail to BookBazaar newletter\n\nEmail: ${newsletter}`
        );
        const mailto = `mailto:bookbazaar704@gmail.com?subject=${subject}&body=${body}`;

        window.open(mailto, '_blank');
      } catch (err) {
        alert('Thank you for subscribing to our newsletter!');
      }
    } else {
      alert('Thank you for subscribing to our newsletter!');
    }

    setNewsletter('');
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <i className="ri-book-line text-white text-xl"></i>
              </div>
              <span className="text-2xl font-bold">BookBazaar</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              The ultimate marketplace for college students to buy, sell, and access educational resources.
              Join thousands of students saving money on textbooks.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-400 hover:text-white transition-colors cursor-pointer">
                <i className="ri-facebook-fill text-xl"></i>
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors cursor-pointer">
                <i className="ri-twitter-fill text-xl"></i>
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors cursor-pointer">
                <i className="ri-instagram-fill text-xl"></i>
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors cursor-pointer">
                <i className="ri-linkedin-fill text-xl"></i>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/browse" className="text-gray-400 hover:text-white">Browse Books</Link></li>
              <li><Link href="/sell" className="text-gray-400 hover:text-white">Sell Books</Link></li>
              <li><Link href="/resources" className="text-gray-400 hover:text-white">Free Resources</Link></li>
              <li><Link href="/book-alerts" className="text-gray-400 hover:text-white">Book Availability Alerts</Link></li>
              <li><Link href="/reviews" className="text-gray-400 hover:text-white">Reviews & Ratings</Link></li>
            </ul>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Features</h3>
            <ul className="space-y-2">
              <li><Link href="/referrals" className="text-gray-400 hover:text-white">Referral Rewards</Link></li>

              <li>
                <button
                  type="button"
                  onClick={openGlobalChat}
                  className="text-gray-400 hover:text-white bg-transparent p-0"
                >
                  Live Chat Support
                </button>
              </li>

              <li><Link href="/buyer-dashboard" className="text-gray-400 hover:text-white">Buyer Dashboard</Link></li>
              <li><Link href="/seller-dashboard" className="text-gray-400 hover:text-white">Seller Dashboard</Link></li>
              <li><Link href="/order-tracking" className="text-gray-400 hover:text-white">Order Tracking</Link></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Stay Connected</h3>

            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <i className="ri-mail-line text-blue-400"></i>
                <span className="text-gray-400 text-sm">bookbazaar704@gmail.com</span>
              </div>

              <div className="flex items-center space-x-3">
                <i className="ri-phone-line text-blue-400"></i>
                <span className="text-gray-400 text-sm">+91 9939562555</span>
              </div>

              <div className="flex items-center space-x-3">
                <i className="ri-customer-service-2-line text-blue-400"></i>
                <button
                  type="button"
                  onClick={openGlobalChat}
                  className="text-blue-400 hover:text-blue-300 text-sm bg-transparent p-0"
                >
                  Live Chat Support
                </button>
              </div>
            </div>

            {/* 🔵 Newsletter — NOW USING MAILTO FEATURE */}
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <input
                type="email"
                value={newsletter}
                onChange={(e) => setNewsletter(e.target.value)}
                placeholder="Subscribe to newsletter"
                required
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              2024 BookHub. All rights reserved. Made with ❤️ for students.
            </div>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-gray-400 hover:text-white text-sm">Privacy Policy</Link>
              <Link href="/terms" className="text-gray-400 hover:text-white text-sm">Terms of Service</Link>
              <Link href="/help" className="text-gray-400 hover:text-white text-sm">Help Center</Link>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
