'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useAuth } from '@/hook/useAuth';
import { authUtils } from '@/utils/auth';

export default function Header() {
  const { user, logout } = useAuth();
  const [cartCount, setCartCount] = useState(0);

  const handleLogout = () => {
    console.log('🚪 Header - Logout clicked');
    logout();
    window.location.href = '/';
  };

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">

          {/* ✅ LOGO SECTION (IMAGE IS NOT A LINK NOW) */}
          <div className="flex items-center space-x-2">
            <img
              src="https://as2.ftcdn.net/v2/jpg/05/65/10/27/1000_F_565102790_JQLUomspfnf5L3G4jdX2xXvZA5vdUFRn.jpg"
              alt="Logo"
              className="w-10 h-10 object-contain"
            />

           <Link href="/" className="flex items-center space-x-2">
  <span
    className="
      text-2xl font-extrabold tracking-wide
      bg-gradient-to-r from-orange-500 via-amber-400 to-gray-900
      bg-clip-text text-transparent
      drop-shadow-[1px_1px_0px_rgba(0,0,0,0.8)]
      "
    style={{
      WebkitTextStroke: '0.6px rgba(0,0,0,0.6)',
    }}
  >
    BookBazaar
  </span>
</Link>

          </div>

          {/* ✅ NAVIGATION */}
          <nav className="flex items-center space-x-6">
            <Link
              href="/browse"
              className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer"
            >
              Browse Books
            </Link>

            <Link
              href="/resources"
              className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer"
            >
              Free Resources
            </Link>

            <Link
              href="/my-rentals"
              className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer"
            >
              My Rentals
            </Link>

            <Link
              href="/sell"
              className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer"
            >
              Sell Books
            </Link>

            <Link
              href="/my-orders"
              className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer"
            >
              My Orders
            </Link>

            <Link
              href="/cart"
              className="relative text-gray-700 hover:text-blue-600 transition-colors cursor-pointer"
            >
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
                    className={`w-8 h-8 ${authUtils.getAvatarColor(
                      user.fullName
                    )} rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-md`}
                    title={user.fullName}
                  >
                    {authUtils.getInitials(user.fullName)}
                  </div>
                  <div className="hidden md:block">
                    <div className="text-sm font-medium text-gray-900">
                      {user.fullName || user.email}
                    </div>
                    <div className="text-xs text-gray-500 capitalize">
                      {user.userType}
                    </div>
                  </div>
                </div>

                <Link
                  href={
                    user.userType === 'seller'
                      ? '/seller-dashboard'
                      : '/buyer-dashboard'
                  }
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
                <Link
                  href="/login"
                  className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                >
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