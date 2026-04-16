# Book Bazaar

Book Bazaar is a full-stack second-hand book marketplace built for students. It helps users discover affordable books, list books for sale, rent titles, manage orders, and explore extra academic resources from one platform.

## Highlights

- Student-focused marketplace for buying and selling second-hand books
- Rental flow for borrowing books for a limited duration
- Order management and order tracking pages
- Review and rating system
- Personalized recommendation section on the home page
- Book browsing, search-oriented category flows, and detailed book pages
- Seller and buyer dashboards
- Reading history and engagement tracking endpoints
- Book alerts, referrals, resources, and chatbot-assisted experience

## Project Structure

```text
.
|-- Backend/           # Express + MongoDB API
|-- Finalyearproject/  # Next.js frontend
|-- package.json       # Root dependency placeholder
```

## Tech Stack

### Frontend

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Recharts
- Lucide React

### Backend

- Node.js
- Express 5
- MongoDB with Mongoose
- JWT authentication
- Cloudinary for media storage

## Main Modules

### Frontend routes

- `/` home page with featured books and recommendations
- `/browse` book catalog
- `/books` and `/books/[id]` book listing and detail views
- `/sell` seller listing flow
- `/cart` and `/checkout` purchase flow
- `/buyer-dashboard` and `/seller-dashboard`
- `/my-orders`, `/my-sales`, `/my-rentals`
- `/order-tracking`, `/reviews`, `/resources`, `/book-alerts`, `/referrals`
- `/login`, `/register`, `/forgot-password`

### Backend API areas

- Authentication
- Books
- Rentals
- Reviews
- Reading history
- Orders
- Seller analytics and seller-specific data

## Local Setup

### Prerequisites

- Node.js 18 or later
- npm
- MongoDB connection string
- Cloudinary account credentials

### 1. Install dependencies

```bash
cd Backend
npm install
```

```bash
cd Finalyearproject
npm install
```

### 2. Configure environment variables

Create `Backend/.env`:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
JWT_SECRET=your_jwt_secret
```

Create `Finalyearproject/.env.local`:

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
```

### 3. Run the backend

```bash
cd Backend
npm run dev
```

### 4. Run the frontend

```bash
cd Finalyearproject
npm run dev
```

The frontend runs on `http://localhost:3000` and the backend runs on `http://localhost:5000`.

## Scripts

### Backend

- `npm run dev` starts the Express server with Nodemon

### Frontend

- `npm run dev` starts the Next.js development server
- `npm run build` creates a production build
- `npm run lint` runs linting

## Notes

- The frontend expects the backend base URL from `NEXT_PUBLIC_BACKEND_URL`.
- The backend connects to MongoDB through `MONGODB_URI`.
- Cloudinary is used for image/media handling in the backend.

## Repository

GitHub repository: [Abhisheksaha7530/Book_Bazaar](https://github.com/Abhisheksaha7530/Book_Bazaar)
