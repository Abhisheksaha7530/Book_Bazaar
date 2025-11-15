
'use client';
import Link from 'next/link';
import { useState } from 'react';

interface BookCardProps {
  id: string;
  title: string;
  author: string;
  subject: string;
  price: number;
  originalPrice: number;
  condition: string;
  image: string;
  seller: string;
  rating: number;
  location: string;
}

export default function BookCard({
  id,
  title,
  author,
  subject,
  price,
  originalPrice,
  condition,
  image,
  seller,
  rating,
  location
}: BookCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const discount = Math.round(((originalPrice - price) / originalPrice) * 100);

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    setTimeout(() => {
      setIsAddingToCart(false);
    }, 1000);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow overflow-hidden">
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover"
        />
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <i className={`${isWishlisted ? 'ri-heart-fill text-red-500' : 'ri-heart-line text-gray-600'} text-sm`}></i>
        </button>
        <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-medium">
          {discount}% OFF
        </div>
      </div>

      <div className="p-4">
        <div className="mb-2">
          <span className="text-xs text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded">
            {subject}
          </span>
        </div>

        <Link href={`/books/${id}`} className="cursor-pointer">
          <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2 hover:text-blue-600 transition-colors">
            {title}
          </h3>
          <p className="text-sm text-gray-600 mb-2">by {author}</p>
        </Link>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-gray-900">₹{price}</span>
            <span className="text-sm text-gray-500 line-through">₹{originalPrice}</span>
          </div>
          <span className={`text-xs px-2 py-1 rounded ${
            condition === 'Like New' ? 'bg-green-100 text-green-700' :
            condition === 'Good' ? 'bg-yellow-100 text-yellow-700' :
            'bg-orange-100 text-orange-700'
          }`}>
            {condition}
          </span>
        </div>

        <div className="flex items-center justify-between mb-3 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <i className="ri-user-line text-xs"></i>
            <span>{seller}</span>
          </div>
          <div className="flex items-center space-x-1">
            <i className="ri-star-fill text-yellow-400 text-xs"></i>
            <span>{rating}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-3 text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <i className="ri-map-pin-line"></i>
            <span>{location}</span>
          </div>
        </div>

        <div className="flex space-x-2">
          <button
            onClick={handleAddToCart}
            disabled={isAddingToCart}
            className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-md hover:bg-blue-700 disabled:bg-blue-400 transition-colors text-sm font-medium cursor-pointer whitespace-nowrap"
          >
            {isAddingToCart ? 'Adding...' : 'Add to Cart'}
          </button>
          <Link
            href={`/books/${id}`}
            className="flex-1 border border-blue-600 text-blue-600 py-2 px-3 rounded-md hover:bg-blue-50 transition-colors text-sm font-medium text-center cursor-pointer whitespace-nowrap"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
