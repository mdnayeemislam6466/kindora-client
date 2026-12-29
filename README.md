# Kindora

Kindora is a community-focused social development events platform where people can discover upcoming events, participate in meaningful activities, and organize positive changes in their communities.

## Live Website

https://kindora-client-black.vercel.app/

## Features

- **Authentication:** Register and log in using email and password or Google authentication.
- **Upcoming Events:** Browse future community events with search and category filtering.
- **Create Events:** Authenticated users can organize events with event details, location, date, and image.
- **Event Management:** Organizers can view, update, and delete their own events.
- **Join Events:** Logged-in users can join events and view their joined events.
- **User Profile:** View and update profile information.
- **Theme Support:** Switch between light and dark themes with system theme support.
- **Responsive Design:** Interface designed for desktop, tablet, and mobile screens.

## Technology Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Better Auth
- MongoDB
- Lucide React
- Sonner
- next-themes

## Getting Started

### 1. Clone the repository

`git clone https://github.com/mdnayeemislam6466/kindora-client.git`

`cd kindora-client`

### 2. Install Dependencies

`npm install`

### 3. Configure Environment Variables

Create `.env.local` by copying `.env.example`.

`cp .env.example .env.local`

Configure the required variables:

- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_APP_URL`
- `BETTER_AUTH_URL`
- `BETTER_AUTH_SECRET`
- `MONGODB_URI`
- `MONGODB_DB`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`

Never commit `.env.local` or expose credentials.

### 4. Run Development Server

`npm run dev`

Open http://localhost:3000 in your browser.

### 5. Production Build

`npm run build`

## Main Routes

| Route | Description |
|---|---|
| `/` | Home page |
| `/events` | Browse upcoming events |
| `/events/[id]` | Event details |
| `/login` | User login |
| `/register` | User registration |
| `/create-event` | Create an event |
| `/manage-events` | Manage your events |
| `/joined-events` | View joined events |
| `/profile` | User profile |

## Backend

Kindora uses a separate Express.js API server.

Live API: https://kindora-server-41te.onrender.com

## License

This project was created for educational purposes.
