'use client';
import Header from '../../components/Header';
import { useState } from 'react';

export default function Sell() {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    subject: '',
    price: '',
    originalPrice: '',
    condition: '',
    edition: '',
    description: '',
    shippingMethod: 'courier',
    location: ''
  });

  const [images, setImages] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImages(Array.from(e.target.files));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      // Reset form or redirect
    }, 2000);
  };

  const subjects = [
    'Computer Science', 'Engineering', 'Mathematics', 'Physics', 
    'Chemistry', 'Biology', 'Business', 'Economics', 'Psychology', 'Other'
  ];

  const conditions = [
    { value: 'like-new', label: 'Like New', desc: 'No visible wear, like brand new' },
    { value: 'good', label: 'Good', desc: 'Minor wear, all pages intact' },
    { value: 'fair', label: 'Fair', desc: 'Visible wear but readable' },
    { value: 'poor', label: 'Poor', desc: 'Heavy wear, some damage' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Sell Your Book</h1>
            <p className="text-gray-600">List your book and connect with potential buyers</p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-sm border">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Book Information */}
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Book Information</h2>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                      Book Title *
                    </label>
                    <input
                      id="title"
                      name="title"
                      type="text"
                      required
                      value={formData.title}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter book title"
                    />
                  </div>

                  <div>
                    <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-2">
                      Author *
                    </label>
                    <input
                      id="author"
                      name="author"
                      type="text"
                      required
                      value={formData.author}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter author name"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="isbn" className="block text-sm font-medium text-gray-700 mb-2">
                      ISBN (Optional)
                    </label>
                    <input
                      id="isbn"
                      name="isbn"
                      type="text"
                      value={formData.isbn}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter ISBN"
                    />
                  </div>

                  <div>
                    <label htmlFor="edition" className="block text-sm font-medium text-gray-700 mb-2">
                      Edition
                    </label>
                    <input
                      id="edition"
                      name="edition"
                      type="text"
                      value={formData.edition}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., 3rd Edition"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <div className="relative">
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                      <option value="">Select subject</option>
                      {subjects.map(subject => (
                        <option key={subject} value={subject}>{subject}</option>
                      ))}
                    </select>
                    <i className="ri-arrow-down-s-line absolute right-2 top-2.5 text-gray-400 pointer-events-none"></i>
                  </div>
                </div>
              </div>

              {/* Pricing & Condition */}
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Pricing & Condition</h2>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                      Your Selling Price *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2 text-gray-500">₹</span>
                      <input
                        id="price"
                        name="price"
                        type="number"
                        required
                        value={formData.price}
                        onChange={handleInputChange}
                        className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="0"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="originalPrice" className="block text-sm font-medium text-gray-700 mb-2">
                      Original Price
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2 text-gray-500">₹</span>
                      <input
                        id="originalPrice"
                        name="originalPrice"
                        type="number"
                        value={formData.originalPrice}
                        onChange={handleInputChange}
                        className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="0"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Book Condition *
                  </label>
                  <div className="grid md:grid-cols-2 gap-3">
                    {conditions.map(condition => (
                      <label key={condition.value} className="flex items-start space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="radio"
                          name="condition"
                          value={condition.value}
                          checked={formData.condition === condition.value}
                          onChange={handleInputChange}
                          className="mt-1 cursor-pointer"
                          required
                        />
                        <div>
                          <div className="font-medium text-gray-900">{condition.label}</div>
                          <div className="text-sm text-gray-600">{condition.desc}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Additional details about the book, any highlights, missing pages, etc."
                  maxLength={500}
                />
                <div className="text-right text-sm text-gray-500 mt-1">
                  {formData.description.length}/500 characters
                </div>
              </div>

              {/* Images */}
              <div>
                <label htmlFor="images" className="block text-sm font-medium text-gray-700 mb-2">
                  Book Images (Max 5)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                  <i className="ri-image-add-line text-3xl text-gray-400 mb-2"></i>
                  <p className="text-gray-600 mb-2">Click to upload book images</p>
                  <input
                    id="images"
                    name="images"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <label htmlFor="images" className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">
                    Choose Images
                  </label>
                  <p className="text-xs text-gray-500 mt-2">PNG, JPG up to 5MB each</p>
                </div>
                {images.length > 0 && (
                  <div className="mt-2 text-sm text-gray-600">
                    {images.length} image(s) selected
                  </div>
                )}
              </div>

              {/* Shipping & Location */}
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Shipping & Location</h2>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Shipping Method *
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="shippingMethod"
                        value="courier"
                        checked={formData.shippingMethod === 'courier'}
                        onChange={handleInputChange}
                        className="mr-2 cursor-pointer"
                      />
                      <span className="text-sm">Ship via courier (buyer pays shipping)</span>
                    </label>
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="shippingMethod"
                        value="pickup"
                        checked={formData.shippingMethod === 'pickup'}
                        onChange={handleInputChange}
                        className="mr-2 cursor-pointer"
                      />
                      <span className="text-sm">Local pickup only</span>
                    </label>
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="shippingMethod"
                        value="both"
                        checked={formData.shippingMethod === 'both'}
                        onChange={handleInputChange}
                        className="mr-2 cursor-pointer"
                      />
                      <span className="text-sm">Both shipping and pickup</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Location *
                  </label>
                  <input
                    id="location"
                    name="location"
                    type="text"
                    required
                    value={formData.location}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="City, State"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-6 border-t">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-blue-400 cursor-pointer whitespace-nowrap"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <i className="ri-loader-4-line animate-spin mr-2"></i>
                      Listing Your Book...
                    </div>
                  ) : (
                    'List Book for Sale'
                  )}
                </button>
                
                <p className="text-xs text-gray-500 text-center mt-3">
                  By listing your book, you agree to our Terms of Service and Community Guidelines
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}