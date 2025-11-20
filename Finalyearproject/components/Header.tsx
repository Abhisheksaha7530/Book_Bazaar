'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useAuth } from '@/hook/useAuth'; // Import the hook
import { authUtils } from '@/utils/auth'; // Import utilities

export default function Header() {
  const { user, logout } = useAuth();
  const [cartCount, setCartCount] = useState(3);

  const handleLogout = () => {
    console.log('🚪 Header - Logout clicked');
    logout();
    window.location.href = '/';
  };

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <i className="ri-book-line text-white text-lg"></i>
            </div>
            <span className="text-xl font-semibold text-gray-900">BookHub</span>
          </Link>

          <div className="flex-1 max-w-xl mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search books by title, author, ISBN..."
                className="w-full px-4 py-2 pl-10 pr-4 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <i className="ri-search-line absolute left-3 top-2.5 text-gray-400 text-sm"></i>
            </div>
          </div>

          <nav className="flex items-center space-x-6">
            <Link href="/browse" className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
              Browse Books
            </Link>
            <Link href="/resources" className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
              Free Resources
            </Link>
            <Link href="/sell" className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
              Sell Books
            </Link>
            
            <Link href="/cart" className="relative text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
              <i className="ri-shopping-cart-line text-xl"></i>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div 
                    className={`w-8 h-8 ${authUtils.getAvatarColor(user.fullName)} rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-md`}
                    title={user.fullName}
                  >
                    {authUtils.getInitials(user.fullName)}
                  </div>
                  <div className="hidden md:block">
                    <div className="text-sm font-medium text-gray-900">{user.fullName || user.email}</div>
                    <div className="text-xs text-gray-500 capitalize">{user.userType}</div>
                  </div>
                </div>
                <Link 
                  href={user.userType === 'seller' ? '/seller-dashboard' : '/buyer-dashboard'} 
                  className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer"
                  title="Dashboard"
                >
                  <i className="ri-dashboard-line text-xl"></i>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="text-gray-700 hover:text-red-600 transition-colors cursor-pointer"
                  title="Logout"
                >
                  <i className="ri-logout-circle-line text-xl"></i>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link href="/login" className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap">
                  Login
                </Link>
                <Link href="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">
                  Sign Up
                </Link>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}