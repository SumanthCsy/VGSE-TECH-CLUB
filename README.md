# VGSE Tech Club Website

This is the official website for the VGSE Tech Club, built with Next.js 16, React 19, TypeScript, and Tailwind CSS.

## Features

- Admin panel for managing activities, services, and links
- Service showcase page with image uploads
- Responsive design with Tailwind CSS
- Firebase integration for data storage with base64 encoded images

## Setup Instructions

### 1. Running the Application

```bash
npm install
npm run dev
```

The application will be available at http://localhost:3000

## Features Implemented

### Admin Panel
- Manage activities (events)
- Manage services (websites/apps created by the club)
- Manage links
- Image upload functionality with base64 encoding for activities and services
- Clean interface showing existing items first with option to add new ones
- Data persistence using Firebase Firestore with base64 encoded images

### Services Page
- Display all club services added by admin
- "Open Service" button to open the service in a new tab
- Data loaded from Firebase Firestore

### Activities
- Display all club activities added by admin
- Individual activity pages with detailed information
- Data loaded from Firebase Firestore

### Navigation
- Added Services link to the main navigation

## Project Structure

```
/app
  /admin          # Admin panel page
  /auth/login     # Admin login page
  /services       # Services showcase page
  /activity/[id]  # Individual activity page
/components
  /ui             # Reusable UI components
  admin-panel.tsx # Admin panel component
  navigation.tsx  # Site navigation
  footer.tsx      # Site footer
  activity-grid.tsx # Activity grid component
  activity-card.tsx # Individual activity card
/hooks            # Custom hooks
/lib              # Utility functions
  firebase.ts       # Firebase configuration
  firebase-utils.ts # Firebase utility functions
/styles           # Global styles
```

## Technical Details

### Image Handling
Images are converted to base64 data URLs and stored directly in Firestore documents. This eliminates the need for separate storage solutions while still supporting image uploads.

### Data Management
All data is persisted using Firebase Firestore, which provides:
- Real-time data synchronization
- Scalable cloud storage
- Robust querying capabilities
- Automatic backups and security

### Authentication
Simple client-side authentication using localStorage. In a production environment, this would be replaced with proper Firebase Authentication.# VGSE-TECH-CLUB
