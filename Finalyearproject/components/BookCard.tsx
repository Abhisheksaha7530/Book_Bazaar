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

  // ✅ SHARE HANDLER
  const handleShare = async () => {
    const shareData = {
      title: title,
      text: `Check out this book: ${title} by ${author}`,
      url: `${window.location.origin}/books/${id}`,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Share cancelled or failed', err);
      }
    } else {
      await navigator.clipboard.writeText(shareData.url);
      alert('Link copied to clipboard');
    }
  };

  // ✅ WHATSAPP SHARE HANDLER
  const handleWhatsAppShare = () => {
    const bookTitle = encodeURIComponent(title || "Check out this book!");
    const bookUrl = typeof window !== 'undefined' ? encodeURIComponent(window.location.origin + "/books/" + id) : '';
    const message = `Check out this book: ${bookTitle}%0A${bookUrl}`;
    const whatsappUrl = `https://wa.me/?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow overflow-hidden">
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover"
        />

        {/* ❤️ Wishlist */}
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <i className={`${isWishlisted ? 'ri-heart-fill text-red-500' : 'ri-heart-line text-gray-600'} text-sm`}></i>
        </button>

        {/* 🔗 Share */}
        <button
          onClick={handleShare}
          title="Share"
          className="absolute top-2 right-12 w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <i className="ri-share-line text-gray-600 text-sm"></i>
        </button>
        {/* 🟢 WhatsApp Share */}
        <button
          onClick={handleWhatsAppShare}
          title="Share on WhatsApp"
          className="absolute top-2 right-22 w-8 h-8 flex items-center justify-center bg-green-500 rounded-full shadow-sm hover:bg-green-600 transition-colors cursor-pointer"
        >
          {/* WhatsApp SVG icon */}
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="white" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.298-.018-.458.13-.606.134-.133.298-.347.447-.52.151-.174.2-.298.3-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.571-.01-.198 0-.52.074-.792.372-.272.298-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.099 3.2 5.077 4.363.71.306 1.263.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.617h-.001a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.455 4.436-9.89 9.893-9.89 2.64 0 5.122 1.029 6.988 2.896a9.825 9.825 0 0 1 2.896 6.994c-.003 5.455-4.438 9.89-9.893 9.89m8.413-18.306A11.815 11.815 0 0 0 12.05.001C5.495 0 .001 5.493 0 12.245a11.96 11.96 0 0 0 1.624 6.021L.057 23.943a1.004 1.004 0 0 0 1.192 1.192l5.697-1.522a11.93 11.93 0 0 0 5.104 1.188h.005c6.553 0 11.847-5.393 11.849-12.042a11.82 11.82 0 0 0-3.473-8.39"/>
          </svg>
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
