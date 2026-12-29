# Kindora

Kindora is a community-focused social development events platform that helps people discover upcoming events, participate in meaningful activities, and organize positive changes in their communities.

## Live Demo

- **Frontend:** https://kindora-client-black.vercel.app/
- **Backend API:** https://kindora-server-41te.onrender.com
- **API Health:** https://kindora-server-41te.onrender.com/health

## Features

- **Authentication:** Register and log in using email and password or Google authentication.
- **Form Validation:** Validate registration, login, event creation, and event updates.
- **Upcoming Events:** Browse future community events.
- **Search and Filters:** Search events and filter by category.
- **Event Sorting:** Sort upcoming events by date or title.
- **Create Events:** Authenticated users can organize events with a title, description, category, location, date, and image.
- **Event Management:** Organizers can view, update, and delete their own events.
- **Event Details:** View event information and participation availability.
- **Join Events:** Logged-in users can join events.
- **Joined Events:** View and track events the user has joined.
- **User Profile:** View and update profile information.
- **Theme Support:** Switch between light and dark themes.
- **Loading States:** Reusable loading skeletons improve the loading experience.
- **Responsive Design:** Designed for desktop, tablet, and mobile screens.
- **Toast Notifications:** Display user feedback for important actions.

## Technology Stack

### Frontend
- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Better Auth
- Lucide React
- Sonner
- next-themes

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Better Auth token verification

## Main Routes

| Route | Description | Access |
|---|---|---|
| `/` | Home page | Public |
| `/events` | Browse upcoming events | Public |
| `/events/[id]` | Event details | Public |
| `/login` | User login | Public |
| `/register` | User registration | Public |
| `/create-event` | Create an event | Authenticated |
| `/manage-events` | Manage your own events | Authenticated |
| `/joined-events` | View joined events | Authenticated |
| `/profile` | User profile | Authenticated |

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB database
- Google OAuth credentials (for Google login)

### 1. Clone the repository

```bash
git clone https://github.com/mdnayeemislam6466/kindora-client.git
cd kindora-client
2. Install dependencies
npm install


3. Configure environment variables
Create a .env.local file in the project root.
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_APP_URL=http://localhost:3000
BETTER_AUTH_URL=http://localhost:3000

BETTER_AUTH_SECRET=your_better_auth_secret

MONGODB_URI=your_mongodb_connection_string
MONGODB_DB=your_database_name

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret


Use your own credentials and configure the backend environment separately.

Security: Never commit .env.local, database credentials, OAuth secrets, or authentication secrets to Git.
4. Start the development server
npm run dev


Open http://localhost:3000 in your browser.
5. Create a production build
npm run build


Backend Repository
The frontend communicates with a separate Express.js API server.

Repository: https://github.com/mdnayeemislam6466/kindora-server

Live API: https://kindora-server-41te.onrender.com
Project Structure
kindora-client/
├── public/
├── src/
│   ├── app/
│   │   ├── api/
│   │   ├── create-event/
│   │   ├── events/
│   │   ├── joined-events/
│   │   ├── login/
│   │   ├── manage-events/
│   │   ├── profile/
│   │   └── register/
│   ├── components/
│   └── lib/
├── .env.example
├── .gitignore
├── package.json
└── README.md


License
This project was created for educational purposes.
