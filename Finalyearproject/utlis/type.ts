// src/utils/type.ts (ya jahan Book interface hai)
export interface Book {
  _id: string;
  id: string;

  title: string;
  author: string;
  isbn: string;
  language: string;
  subject: string;
  course: string;
  semester: string;

  price: number;
  originalPrice: number;
  condition: string;
  conditionDetails?: string;

  description?: string;
  features?: string[];
  images: string[];

  seller: string; // seller id or name
  status: 'available' | 'rented' | 'sold';

  // 🔹 Rental related fields
  isRentable: boolean;
  depositAmount?: number;       // security deposit
  rentPerDay?: number;          // ya per week, jo tum chaho
  currentlyRentedBy?: string | null; // userId
  rentDueDate?: string | null;  // ISO string

  // meta
  featured?: boolean;
  averageRating?: number;
  totalReviews?: number;
}
