"use client";
import Head from 'next/head';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Sell() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    subject: '',
    course: '',
    semester: '',
    price: '',
    originalPrice: '',
    condition: '',
    conditionDetails: '',
    edition: '',
    publisher: '',
    language: 'English',
    pages: '',
    description: '',
    features: ''
  });

  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const subjects = [
    'Computer Science', 'Engineering', 'Mathematics','Commerce', 'Business', 'Economics', 'Psychology', 'Other'
  ];

  const courses = ['B.Tech', 'B.Sc', 'M.Tech', 'M.Sc', 'GATE', 'B.Com', 'M.Com', 'MBA', 'BBA', 'BCA', 'MCA'];
  
  const semesters = ['0','1', '2', '3', '4', '5', '6', '7', '8'];

  const conditions = [
    { value: 'Like New', label: 'Like New', desc: 'No visible wear, like brand new' },
    { value: 'Good', label: 'Good', desc: 'Minor wear, all pages intact' },
    { value: 'Fair', label: 'Fair', desc: 'Visible wear but readable' },
    { value: 'Poor', label: 'Poor', desc: 'Heavy wear, some damage' }
  ];

  useEffect(() => {
    const urls = images.map(file => URL.createObjectURL(file));
    setPreviews(urls);
    return () => urls.forEach(url => URL.revokeObjectURL(url));
  }, [images]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageUpload = (e) => {
    setErrorMsg('');
    if (!e.target.files) return;
    const selected = Array.from(e.target.files);

    if (selected.length + images.length > 5) {
      setErrorMsg('Maximum 5 images allowed.');
      return;
    }

    const tooLarge = selected.find(f => f.size > 5 * 1024 * 1024);
    if (tooLarge) {
      setErrorMsg('Each image must be 5MB or smaller.');
      return;
    }

    setImages(prev => [...prev, ...selected]);
  };

  const removeImageAt = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setIsSubmitting(true);

    try {
      // Validate required fields
      const requiredFields = ['title', 'author', 'subject', 'course', 'semester', 'price', 'originalPrice', 'condition', 'description'];
      for (const field of requiredFields) {
        if (!formData[field]) {
          throw new Error(`Please fill in the ${field} field.`);
        }
      }

      // Validate images
      if (images.length === 0) {
        throw new Error('Please upload at least one image.');
      }

      // Get token from localStorage
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Please login to list a book.');
      }

      // Create FormData for multipart/form-data
      const formDataToSend = new FormData();
      
      // Append all text fields
      formDataToSend.append('title', formData.title);
      formDataToSend.append('author', formData.author);
      formDataToSend.append('subject', formData.subject);
      formDataToSend.append('course', formData.course);
      formDataToSend.append('semester', formData.semester);
      formDataToSend.append('price', formData.price);
      formDataToSend.append('originalPrice', formData.originalPrice);
      formDataToSend.append('condition', formData.condition);
      formDataToSend.append('description', formData.description);
      
      // Optional fields
      if (formData.isbn) formDataToSend.append('isbn', formData.isbn);
      if (formData.edition) formDataToSend.append('edition', formData.edition);
      if (formData.publisher) formDataToSend.append('publisher', formData.publisher);
      if (formData.language) formDataToSend.append('language', formData.language);
      if (formData.pages) formDataToSend.append('pages', formData.pages);
      if (formData.conditionDetails) formDataToSend.append('conditionDetails', formData.conditionDetails);
      
      // Handle features (if you want to support multiple features)
      if (formData.features) {
        const featuresArray = formData.features.split(',').map(f => f.trim()).filter(f => f);
        formDataToSend.append('features', JSON.stringify(featuresArray));
      }
      
      // Append all images with the field name 'images'
      images.forEach(image => {
        formDataToSend.append('images', image);
      });

      // Make API call
      const response = await fetch('http://localhost:5000/api/v1/book', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
          // DO NOT set Content-Type header - browser will set it automatically with boundary
        },
        body: formDataToSend
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to create book listing');
      }

      if (result.success) {
        setSuccessMsg('Book listed successfully!');
        // Reset form and redirect after short delay
        setTimeout(() => {
          setFormData({
            title: '',
            author: '',
            isbn: '',
            subject: '',
            course: '',
            semester: '',
            price: '',
            originalPrice: '',
            condition: '',
            conditionDetails: '',
            edition: '',
            publisher: '',
            language: 'English',
            pages: '',
            description: '',
            features: ''
          });
          setImages([]);
          setPreviews([]);
          // REDIRECT TO HOME
          router.push('/');
        }, 1500);
      }
    } catch (err) {
      console.error('Submit error:', err);
      setErrorMsg(err.message || 'Something went wrong.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Head>
        <title>Sell a Book | BookHub</title>
      </Head>
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Sell Your Book</h1>
          <p className="text-gray-600">List your book and connect with potential buyers</p>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-sm border">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Book Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Introduction to Algorithms"
              />
            </div>

            {/* Author */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Author *
              </label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Thomas H. Cormen"
              />
            </div>

            {/* ISBN */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ISBN (Optional)
              </label>
              <input
                type="text"
                name="isbn"
                value={formData.isbn}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 978-0262033848"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subject *
              </label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Subject</option>
                {subjects.map(sub => (
                  <option key={sub} value={sub}>{sub}</option>
                ))}
              </select>
            </div>

            {/* Course & Semester */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Course *
                </label>
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Course</option>
                  {courses.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Semester *
                </label>
                <select
                  name="semester"
                  value={formData.semester}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Semester</option>
                  {semesters.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Price & Original Price */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Selling Price (₹) *
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="500"
                  min="0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Original Price (₹) *
                </label>
                <input
                  type="number"
                  name="originalPrice"
                  value={formData.originalPrice}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="1000"
                  min="0"
                />
              </div>
            </div>

            {/* Condition */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Condition *
              </label>
              <select
                name="condition"
                value={formData.condition}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Condition</option>
                {conditions.map(cond => (
                  <option key={cond.value} value={cond.value}>
                    {cond.label} - {cond.desc}
                  </option>
                ))}
              </select>
            </div>

            {/* Condition Details */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Condition Details (Optional)
              </label>
              <textarea
                name="conditionDetails"
                value={formData.conditionDetails}
                onChange={handleInputChange}
                rows={2}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Any specific details about the condition..."
                maxLength={500}
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Describe your book..."
                maxLength={2000}
              />
            </div>

            {/* Features */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Features (Optional, comma-separated)
              </label>
              <input
                type="text"
                name="features"
                value={formData.features}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Highlighted, Notes included, Solutions manual"
              />
            </div>

            {/* Images */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Book Images (Max 5) *
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                <div className="text-3xl text-gray-400 mb-2">📷</div>
                <p className="text-gray-600 mb-2">Click to upload book images</p>
                <input
                  id="images"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <label
                  htmlFor="images"
                  className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors cursor-pointer"
                >
                  Choose Images
                </label>
                <p className="text-xs text-gray-500 mt-2">PNG, JPG up to 5MB each</p>
              </div>

              {previews.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {previews.map((src, i) => (
                    <div key={i} className="relative border rounded overflow-hidden">
                      <img src={src} alt={`preview-${i}`} className="w-full h-32 object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImageAt(i)}
                        className="absolute top-1 right-1 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded hover:bg-opacity-70"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Error/Success Messages */}
            {errorMsg && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                {errorMsg}
              </div>
            )}
            {successMsg && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
                {successMsg}
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-6 border-t">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-blue-400 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Listing Your Book...' : 'List Book for Sale'}
              </button>
              <p className="text-xs text-gray-500 text-center mt-3">
                By listing your book, you agree to our Terms of Service
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
