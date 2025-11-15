
'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Footer() {
  const [newsletter, setNewsletter] = useState('');
  const [showChatWidget, setShowChatWidget] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for subscribing to our newsletter!');
    setNewsletter('');
  };

  return (
    <>
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <i className="ri-book-line text-white text-xl"></i>
                </div>
                <span className="text-2xl font-bold">BookHub</span>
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
                <li><Link href="/browse" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Browse Books</Link></li>
                <li><Link href="/sell" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Sell Books</Link></li>
                <li><Link href="/resources" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Free Resources</Link></li>
                <li><Link href="/book-alerts" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Book Availability Alerts</Link></li>
                <li><Link href="/reviews" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Reviews & Ratings</Link></li>
              </ul>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Features</h3>
              <ul className="space-y-2">
                <li><Link href="/referrals" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Referral Rewards</Link></li>
                <li><Link href="/chat" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Live Chat Support</Link></li>
                <li><Link href="/buyer-dashboard" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Buyer Dashboard</Link></li>
                <li><Link href="/seller-dashboard" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Seller Dashboard</Link></li>
                <li><Link href="/order-tracking" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Order Tracking</Link></li>
              </ul>
            </div>

            {/* Contact & Newsletter */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Stay Connected</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <i className="ri-mail-line text-blue-400"></i>
                  <span className="text-gray-400 text-sm">sahilkr82100@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="ri-phone-line text-blue-400"></i>
                  <span className="text-gray-400 text-sm">+91 9939562555</span>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="ri-customer-service-2-line text-blue-400"></i>
                  <button 
                    onClick={() => setShowChatWidget(true)}
                    className="text-blue-400 hover:text-blue-300 text-sm cursor-pointer"
                  >
                    Live Chat Support
                  </button>
                </div>
              </div>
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
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors cursor-pointer whitespace-nowrap"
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
                2024 BookHub. All rights reserved. Made with for students.
              </div>
              <div className="flex space-x-6">
                <Link href="/privacy" className="text-gray-400 hover:text-white text-sm cursor-pointer">Privacy Policy</Link>
                <Link href="/terms" className="text-gray-400 hover:text-white text-sm cursor-pointer">Terms of Service</Link>
                <Link href="/help" className="text-gray-400 hover:text-white text-sm cursor-pointer">Help Center</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Chat Widget */}
      {showChatWidget && (
        <div className="fixed bottom-4 right-4 w-80 h-96 bg-white rounded-lg shadow-2xl border z-50">
          <div className="bg-blue-600 text-white p-4 rounded-t-lg flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <i className="ri-customer-service-2-line"></i>
              <span className="font-medium">Live Chat Support</span>
            </div>
            <button 
              onClick={() => setShowChatWidget(false)}
              className="text-white hover:text-gray-200 cursor-pointer"
            >
              <i className="ri-close-line text-xl"></i>
            </button>
          </div>
          <div className="p-4 h-72 flex flex-col">
            <div className="flex-1 space-y-3 overflow-y-auto">
              <div className="bg-gray-100 p-3 rounded-lg">
                <div className="text-sm font-medium text-gray-800">Support Agent</div>
                <div className="text-sm text-gray-600 mt-1">
                  Hello! How can I help you today? 
                </div>
              </div>
            </div>
            <div className="border-t pt-3 mt-3">
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Type your message..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 cursor-pointer whitespace-nowrap">
                  <i className="ri-send-plane-line"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <button 
        onClick={() => setShowChatWidget(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 z-40 cursor-pointer"
      >
        <i className="ri-customer-service-2-line text-xl"></i>
      </button>
    </>
  );
}
