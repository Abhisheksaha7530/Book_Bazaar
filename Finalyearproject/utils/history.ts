// utils/history.ts
const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';

export type HistoryEventType =
  | 'view'
  | 'wishlist'
  | 'rented'
  | 'purchased'
  | 'reviewed';

export async function logReadingHistory(params: {
  userId?: string | null;
  bookId: string;
  eventType?: HistoryEventType;
}) {
  const { userId, bookId, eventType = 'view' } = params;

  // guest user ke liye backend hit nahi kar rahe – sirf localStorage
  if (!userId) {
    try {
      const key = 'book_history_ids';
      const raw = window.localStorage.getItem(key);
      const arr: string[] = raw ? JSON.parse(raw) : [];
      if (!arr.includes(bookId)) {
        arr.push(bookId);
        window.localStorage.setItem(key, JSON.stringify(arr));
      }
    } catch {
      // ignore
    }
    return;
  }

  // logged-in -> backend ko ping
  try {
    await fetch(`${BACKEND_URL}/api/v1/history`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, bookId, eventType }),
    });
  } catch (err) {
    console.warn('logReadingHistory failed', err);
  }
}

// recommendation ke liye history se bookIds nikaalna
export async function fetchHistoryBookIds(userId?: string | null) {
  if (!userId) {
    // guest user -> localStorage se ids
    try {
      const raw = window.localStorage.getItem('book_history_ids');
      const arr: string[] = raw ? JSON.parse(raw) : [];
      return arr;
    } catch {
      return [];
    }
  }

  const res = await fetch(
    `${BACKEND_URL}/api/v1/history/book-ids?userId=${userId}`,
    { cache: 'no-store' }
  );
  if (!res.ok) return [];
  const json = await res.json();
  return (json.data || []).map((x: any) => String(x.bookId));
}
