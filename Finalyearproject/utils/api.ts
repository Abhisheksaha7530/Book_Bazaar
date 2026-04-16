// frontend/src/utils/api.ts (example path)
const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';

export async function fetchUserRentals(userId: string) {
  const res = await fetch(
    `${BACKEND_URL}/api/v1/rentals/my?userId=${userId}`,
    {
      cache: 'no-store',
    }
  );

  if (!res.ok) {
    throw new Error('Failed to load rentals');
  }

  return res.json(); // { success, data: [...] }
}

export async function returnRental(rentalId: string) {
  const res = await fetch(
    `${BACKEND_URL}/api/v1/rentals/${rentalId}/return`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
    }
  );

  if (!res.ok) {
    throw new Error('Failed to return rental');
  }

  return res.json(); // { success, data: { rental, lateDays, lateFee } }
}
