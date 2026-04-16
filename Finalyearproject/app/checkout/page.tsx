// app/checkout/page.tsx
'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Head from 'next/head';
import Header from '@/components/Header';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hook/useAuth';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
const LOCAL_CART_KEY = 'cart';

interface CartItem {
  _id?: string;
  id?: string;
  title: string;
  author?: string;
  price: number;
  originalPrice?: number;
  images?: string[];
  seller?: string;
  quantity?: number;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useAuth();

  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({
    name: '',
    phone: '',
    line1: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [shippingCharges, setShippingCharges] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const raw = localStorage.getItem(LOCAL_CART_KEY) || '[]';
    try {
      const stored: any[] = JSON.parse(raw);
      // Convert to condensed cart with quantities
      const map = new Map<string, CartItem>();
      for (const b of stored) {
        const id = String(b._id ?? b.id ?? b.id ?? b);
        const key = id;
        const existing = map.get(key);
        if (existing) {
          existing.quantity = (existing.quantity ?? 1) + 1;
        } else {
          map.set(key, {
            _id: b._id ?? id,
            id,
            title: b.title ?? 'Untitled',
            author: b.author,
            price: Number(b.price ?? 0),
            originalPrice: Number(b.originalPrice ?? b.price ?? 0),
            images: Array.isArray(b.images) ? b.images : b.image ? [b.image] : [],
            seller: typeof b.seller === 'string' ? b.seller : b.seller?.name ?? b.seller?.fullName,
            quantity: 1,
          });
        }
      }
      setCart(Array.from(map.values()));
    } catch (e) {
      setCart([]);
    }
  }, []);

  const subtotal = useMemo(
    () => cart.reduce((s, it) => s + (it.price ?? 0) * (it.quantity ?? 1), 0),
    [cart]
  );
  const total = subtotal + shippingCharges;

  // quick pincode shipping calc
  const calcShipping = () => {
    if (address.pincode && address.pincode.length === 6) {
      const weight = cart.reduce((acc, it) => acc + (it.quantity ?? 1), 0);
      setShippingCharges(50 + weight * 20);
    } else {
      setShippingCharges(0);
      alert('Please enter a valid 6-digit pincode to estimate shipping.');
    }
  };

  const ensureLoggedIn = () => {
    if (!user) {
      router.push(`/login?redirect=/checkout`);
      return false;
    }
    return true;
  };

  // ---------- PAYMENT FLOW (simple Razorpay example) ----------
  // Steps:
  // 1) call backend POST /api/v1/payments/create-order with amount -> backend creates Razorpay order and returns { orderId, key }
  // 2) use Razorpay checkout on client to open payment modal
  // 3) on success -> call backend POST /api/v1/orders to create order record (or backend can create order before payment and update on success)
  //
  // For now I'll implement a fallback "Fake Payment" button (for dev) and stub for real integration.
  const handleFakePaymentAndCreateOrder = async () => {
    try {
      if (!ensureLoggedIn()) return;
      if (!cart.length) {
        alert('Your cart is empty');
        return;
      }
      if (!address.line1 || !address.city || !address.pincode) {
        alert('Please fill delivery address (line1, city, pincode).');
        return;
      }

      setLoading(true);
      setError(null);

      const userId =
        (user as any)?._id || (user as any)?.id || (user as any)?.userId || null;

      // create order on backend (status: pending/payment-verified)
      const body = {
        userId,
        items: cart.map((c) => ({
          bookId: c._id ?? c.id,
          title: c.title,
          price: c.price,
          quantity: c.quantity ?? 1,
          seller: c.seller,
        })),
        address,
        amount: total,
        payment: {
          method: 'fake',
          transactionId: `FAKE_${Date.now()}`,
          status: 'paid',
        },
      };

      const res = await fetch(`${BACKEND_URL}/api/v1/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const json = await res.json().catch(() => null);
        throw new Error(json?.message || 'Failed to create order.');
      }

      const json = await res.json();
      // clear cart
      localStorage.removeItem(LOCAL_CART_KEY);
      alert('Order placed successfully! Redirecting to My Orders.');
      router.push('/my-orders');
    } catch (err: any) {
      console.error('Checkout error', err);
      setError(err?.message || 'Something went wrong during checkout.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Checkout | BookHub</title>
      </Head>
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4">Checkout</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <section className="md:col-span-2 space-y-4">
            <div className="bg-white p-6 rounded-lg border">
              <h2 className="font-semibold mb-3">Delivery Address</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input value={address.name} onChange={(e)=>setAddress({...address,name:e.target.value})} placeholder="Full name" className="px-3 py-2 border rounded" />
                <input value={address.phone} onChange={(e)=>setAddress({...address,phone:e.target.value})} placeholder="Phone" className="px-3 py-2 border rounded" />
                <input value={address.line1} onChange={(e)=>setAddress({...address,line1:e.target.value})} placeholder="Address line 1" className="px-3 py-2 border rounded md:col-span-2" />
                <input value={address.city} onChange={(e)=>setAddress({...address,city:e.target.value})} placeholder="City" className="px-3 py-2 border rounded" />
                <input value={address.state} onChange={(e)=>setAddress({...address,state:e.target.value})} placeholder="State" className="px-3 py-2 border rounded" />
                <div className="flex gap-2">
                  <input value={address.pincode} onChange={(e)=>setAddress({...address,pincode:e.target.value})} placeholder="Pincode" className="px-3 py-2 border rounded flex-1" />
                  <button onClick={calcShipping} className="px-4 py-2 bg-gray-100 rounded">Estimate</button>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg border">
              <h2 className="font-semibold mb-3">Order Summary</h2>
              <div className="divide-y">
                {cart.map((it) => (
                  <div key={it._id ?? it.id} className="flex justify-between py-3">
                    <div>
                      <div className="font-medium">{it.title}</div>
                      <div className="text-xs text-gray-500">x{it.quantity ?? 1}</div>
                    </div>
                    <div className="font-semibold">₹{(it.price * (it.quantity ?? 1)).toFixed(0)}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <aside className="space-y-4">
            <div className="bg-white p-6 rounded-lg border">
              <h3 className="font-semibold mb-2">Price Details</h3>
              <div className="flex justify-between text-sm mb-1"><span>Subtotal</span><span>₹{subtotal}</span></div>
              <div className="flex justify-between text-sm mb-1"><span>Shipping</span><span>₹{shippingCharges}</span></div>
              <hr className="my-2" />
              <div className="flex justify-between font-semibold text-lg"> <span>Total</span> <span>₹{total}</span> </div>

              <div className="mt-4">
                <button onClick={handleFakePaymentAndCreateOrder} disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                  {loading ? 'Processing…' : 'Pay & Place order (Dev)'}
                </button>
              </div>

              <div className="mt-3 text-xs text-gray-500">
                For production integrate Razorpay/Stripe — see backend endpoints instructions below.
              </div>

              {error && <div className="mt-3 text-sm text-red-600">{error}</div>}
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
