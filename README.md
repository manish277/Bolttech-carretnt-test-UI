# Bolttech Car Rental - Frontend

Frontend app for Bolttech Car Rental system. Built with React, Vite, and Tailwind CSS.

## Setup

Make sure you have Node.js installed (v18+ should work fine).

```bash
npm install
```

Create a `.env` file in the root directory:

```
VITE_API_BASE_URL=http://localhost:4000
```

Update the URL if your backend runs on a different port.

## Running the App

Start the dev server:

```bash
npm run dev
```

The app will open at `http://localhost:5173` (or whatever port Vite picks).

Make sure the backend API is running on port 4000 (or whatever you set in `.env`).

## Features

- **Search Page**: Search for available cars by date range. You can book directly from the search results - just click the "Book" button on any car.
- **Bookings Page**: View all existing bookings in a table.

## Tech Stack

- React 19
- Vite
- React Router for navigation
- Tailwind CSS for styling
- Axios for API calls

## Building for Production

```bash
npm run build
```


## Notes

- Date inputs won't let you select past dates
- The app validates booking dates before submitting
- All API errors are shown inline in the UI
