'use client';

import Head from 'next/head';
import Header from '../../components/Header';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hook/useAuth';

interface CartItem {
  id: string;
  title: string;
  author: string;
  price: number;
  originalPrice: number;
  condition: string;
  image: string;
  seller: string;
  quantity: number;
  weight: number;
}

const LOCAL_CART_KEY = 'cart'; // agar tu alag key use karta hai, yahan change kar dena

export default function Cart() {
  const router = useRouter();
  const { user } = useAuth(); // Header bhi isi se user dikha raha hai

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [pincode, setPincode] = useState('');
  const [shippingCharges, setShippingCharges] = useState(0);

  // ---- Helper: current userId nikalne ka safest tareeka ----
  const getCurrentUserId = (): string | null => {
    // 1️⃣ auth context se
    if (user) {
      const anyUser = user as any;
      const id = anyUser._id || anyUser.id || anyUser.userId;
      if (id) return String(id);
    }

    // 2️⃣ localStorage se (authUser / user jaise tum use karte ho)
    if (typeof window !== 'undefined') {
      try {
        const raw =
          window.localStorage.getItem('authUser') ||
          window.localStorage.getItem('user') ||
          window.localStorage.getItem('currentUser');

        if (raw) {
          const parsed = JSON.parse(raw);
          const u = parsed.user || parsed;
          const id = u._id || u.id || u.userId;
          if (id) return String(id);
        }
      } catch (e) {
        console.warn('Failed to read user from localStorage', e);
      }
    }

    return null;
  };

  // 🔹 Cart ko wapas localStorage me sync karo (array of books)
  const syncLocalStorage = (items: CartItem[]) => {
    try {
      if (typeof window === 'undefined') return;

      const expanded: any[] = [];
      items.forEach((item) => {
        for (let i = 0; i < item.quantity; i++) {
          expanded.push({
            _id: item.id,
            id: item.id,
            title: item.title,
            author: item.author,
            price: item.price,
            originalPrice: item.originalPrice,
            condition: item.condition,
            images: [item.image],
            seller: item.seller,
          });
        }
      });

      localStorage.setItem(LOCAL_CART_KEY, JSON.stringify(expanded));
    } catch (e) {
      console.error('Failed to sync cart to localStorage', e);
    }
  };

  // 🔹 Page load par localStorage se cart load karo
  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const raw = localStorage.getItem(LOCAL_CART_KEY) || '[]';
      const stored: any[] = JSON.parse(raw);

      const map = new Map<string, CartItem>();

      for (const b of stored) {
        const id = String(b._id ?? b.id);

        const sellerName =
          typeof b.seller === 'string'
            ? b.seller
            : b.seller?.fullName ??
              b.seller?.name ??
              b.sellerName ??
              'Seller';

        const existing = map.get(id);
        if (existing) {
          existing.quantity += 1;
        } else {
          const item: CartItem = {
            id,
            title: b.title ?? 'Untitled Book',
            author: b.author ?? 'Unknown',
            price: Number(b.price ?? 0),
            originalPrice: Number(
              b.originalPrice !== undefined
                ? b.originalPrice
                : b.price ?? 0
            ),
            condition: b.condition ?? 'Good',
            image:
              (Array.isArray(b.images) && b.images.length > 0
                ? b.images[0]
                : b.image) ?? '/images/book-placeholder.png',
            seller: sellerName,
            quantity: 1,
            weight: 1, // approx 1kg
          };
          map.set(id, item);
        }
      }

      const items = Array.from(map.values());
      setCartItems(items);
    } catch (e) {
      console.error('Failed to load cart from localStorage', e);
    }
  }, []);

  const updateQuantity = (id: string, newQuantity: number) => {
    setShippingCharges(0);

    setCartItems((items) => {
      let updated: CartItem[];

      if (newQuantity === 0) {
        updated = items.filter((item) => item.id !== id);
      } else {
        updated = items.map((item) =>
          item.id === id ? { ...item, quantity: newQuantity } : item
        );
      }

      syncLocalStorage(updated);
      return updated;
    });
  };

  const removeItem = (id: string) => {
    setShippingCharges(0);

    setCartItems((items) => {
      const updated = items.filter((item) => item.id !== id);
      syncLocalStorage(updated);
      return updated;
    });
  };

  const calculateShipping = () => {
    if (pincode.length === 6) {
      const totalWeight = cartItems.reduce(
        (sum, item) => sum + item.weight * item.quantity,
        0
      );
      const baseRate = 50;
      const weightRate = totalWeight * 25;
      setShippingCharges(baseRate + weightRate);
    } else {
      alert('Please enter a valid 6-digit pincode.');
    }
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalSavings = cartItems.reduce(
    (sum, item) =>
      sum + (item.originalPrice - item.price) * item.quantity,
    0
  );
  const total = subtotal + shippingCharges;

  // 👉 Ab yahi se Address + Payment page (checkout) pe jaayenge
  const handleProceedToCheckout = () => {
    if (!cartItems.length) {
      alert('Your cart is empty.');
      return;
    }

    const userId = getCurrentUserId();
    if (!userId) {
      // login nahi mila → login page with redirect
      router.push('/login?redirect=/cart');
      return;
    }

    // ✅ user logged in, ab sirf /checkout pe bhejenge
    router.push('/checkout');
  };

  return (
    <>
      <Head>
        <title>Cart | BookHub</title>
      </Head>
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Shopping Cart
          </h1>
          <p className="text-gray-600">
            {cartItems.length} item
            {cartItems.length !== 1 ? 's' : ''} in your cart
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-shopping-cart-line text-3xl text-gray-400"></i>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-600 mb-6">
              Start shopping to add items to your cart
            </p>
            <Link
              href="/browse"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              Browse Books
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-6 rounded-lg shadow-sm border"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-24 object-cover rounded"
                    />

                    <div className="flex-1">
                      <Link
                        href={`/books/${item.id}`}
                        className="cursor-pointer"
                      >
                        <h3 className="font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                          {item.title}
                        </h3>
                      </Link>
                      <p className="text-sm text-gray-600 mb-1">
                        by {item.author}
                      </p>
                      <p className="text-xs text-gray-500 mb-2">
                        Sold by {item.seller}
                      </p>

                      <div className="flex items-center space-x-3">
                        <span className="text-lg font-bold text-gray-900">
                          ₹{item.price}
                        </span>
                        <span className="text-sm text-gray-500 line-through">
                          ₹{item.originalPrice}
                        </span>
                        <span
                          className={`text-xs px-2 py-1 rounded ${
                            item.condition === 'Like New'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}
                        >
                          {item.condition}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-end space-y-3">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="w-8 h-8 flex items-center justify-center border rounded-md hover:bg-gray-50 cursor-pointer"
                        >
                          <i className="ri-subtract-line text-sm"></i>
                        </button>
                        <span className="w-12 text-center font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="w-8 h-8 flex items-center justify-center border rounded-md hover:bg-gray-50 cursor-pointer"
                        >
                          <i className="ri-add-line text-sm"></i>
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-600 hover:text-red-700 text-sm cursor-pointer whitespace-nowrap"
                      >
                        <i className="ri-delete-bin-line mr-1"></i>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg shadow-sm border sticky top-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Order Summary
                </h2>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm text-green-600">
                    <span>You Save</span>
                    <span>-₹{totalSavings}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Shipping</span>
                    <span>
                      {shippingCharges > 0
                        ? `₹${shippingCharges}`
                        : 'Calculate'}
                    </span>
                  </div>
                  <hr />
                  <div className="flex justify-between font-semibold">
                    <span>Total</span>
                    <span>₹{total}</span>
                  </div>
                </div>

                {/* Shipping Calculator */}
                <div className="mb-4">
                  <label
                    htmlFor="pincode"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Enter Pincode for Shipping
                  </label>
                  <div className="flex space-x-2">
                    <input
                      id="pincode"
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="Enter pincode"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      maxLength={6}
                    />
                    <button
                      onClick={calculateShipping}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md text-sm hover:bg-gray-200 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Check
                    </button>
                  </div>
                </div>

                {/* 👉 Ab yahan se direct order create nahi hoga, sirf checkout page pe jaayega */}
                <button
                  onClick={handleProceedToCheckout}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors text-center block cursor-pointer whitespace-nowrap"
                >
                  Proceed to Checkout
                </button>

                <div className="mt-4 text-center">
                  <Link
                    href="/browse"
                    className="text-blue-600 hover:text-blue-700 text-sm cursor-pointer whitespace-nowrap"
                  >
                    Continue Shopping
                  </Link>
                </div>

                {/* Trust Badges */}
                <div className="mt-6 pt-4 border-t">
                  <div className="text-xs text-gray-500 space-y-2">
                    <div className="flex items-center space-x-2">
                      <i className="ri-shield-check-line text-green-500"></i>
                      <span>Secure Payment</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <i className="ri-truck-line text-blue-500"></i>
                      <span>Fast Delivery</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <i className="ri-customer-service-2-line text-purple-500"></i>
                      <span>24/7 Support</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
