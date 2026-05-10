# Random Users UI

A React-based user interface that fetches and displays random user profiles from the FreeAPI Random Users endpoint.

## Features

- **User Cards**: Displays 12 users per page in a responsive grid layout
- **User Information**: Shows name, age, location, nationality, email, phone, and profile picture
- **Gender Badges**: Color-coded badges (blue for male, pink for female)
- **Pagination**: Navigate through 50 pages of user data
- **Loading States**: Spinner animation while fetching data
- **Error Handling**: Retry button on fetch failures
- **Hover Effects**: Smooth card lift animations

## Tech Stack

- React 19
- Vite
- Plain CSS (no framework)

## Getting Started

```bash
npm install
npm run dev
```

## API

Uses the [FreeAPI Random Users](https://api.freeapi.app/api/v1/public/randomusers) endpoint.
