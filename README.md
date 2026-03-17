# Reels-Style Food App (MERN Stack)

A mobile-first web application designed to mimic the immersive, full-screen video scrolling experience of Instagram Reels and TikTok. It is specifically tailored for food discovery, allowing users to scroll through food videos and click directly to partner restaurant websites.

## Features
- **TikTok/Reels-Style UI**: Seamless vertical video scrolling with CSS Snap-to-screen functionality, prioritizing mobile dimensions.
- **Smart Video Playback**: Uses React IntersectionObserver to intelligently auto-play videos in view, and automatically pause/rewind videos when swiped away to save network and battery resources.
- **Dual Authentication System**: Isolated and secure registration/login flows for standard Users versus Business/Food Partners.
- **Interactive Video Overlays**: Dynamic descriptions (truncated gracefully to 2 lines) and aesthetic, glassmorphic "Visit Store" buttons that route traffic directly to partner websites.
- **Secure Backend Architecture**: Built with Node/Express, protected by HttpOnly JWT cookies, deeply integrated with MongoDB/Mongoose, and utilizing ImageKit for smooth video delivery.

## Demo
**

![App Screenshot 1 Label](YOUR_SCREENSHOT_LINK_HERE)

![App Screenshot 2 Label](YOUR_SCREENSHOT_LINK_HERE)

## Tech Stack
- **Frontend**: React.js, Vite, React Router DOM, Axios, Vanilla CSS
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, Bcrypt
- **Cloud Storage**: ImageKit

## Running Locally

### 1. Prerequisites
- Node.js installed
- MongoDB Atlas cluster URL
- ImageKit account and API Keys

### 2. Environment Setup
Create a .env file at the root of the project with the following variables:
```env
MONGODB_URI=your_mongo_database_url
JWT_SECRET=your_super_secret_jwt_string
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url
```

### 3. Installation and Boot
**Backend (Terminal 1):**
```bash
cd backend
npm install
node server.js
```

**Frontend (Terminal 2):**
```bash
cd frontend
npm install
npm run dev
```
