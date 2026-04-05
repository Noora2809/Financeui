# Finance Dashboard UI

A clean and responsive finance dashboard built with React for frontend evaluation.

## Features

- Dashboard summary cards
- Monthly trend chart
- Spending by category chart
- Transactions table
- Search, filter, and sort
- Simulated role-based UI
- Admin add/edit transaction functionality
- Insights section
- Empty state handling
- Responsive design
- localStorage persistence

## Tech Stack

- React
- CSS
- Recharts

## Setup Instructions

1. Clone the repository
2. Run `npm install`
3. Run `npm run dev`

## Role-based UI

- Viewer: can only view data
- Admin: can add and edit transactions

## Notes

- This project uses mock/static data
- RBAC is simulated on the frontend only
- Data is saved to localStorage for persistence

## Approach

The application is structured using reusable React components. State is managed with React hooks. Chart data, summary values, and insights are derived from the main transactions state.

## Possible Improvements

- Dark mode
- Delete transaction
- Export to CSV
- Backend API integration