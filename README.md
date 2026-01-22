# Rate Limiter Dashboard (Frontend)

A simple React dashboard used to test and visualize backend rate-limiting behavior.

This application allows users to send requests with a custom client ID and observe whether the request is allowed or blocked by the backend rate limiter.

## Features

- Enter a client ID
- Send requests to backend API
- Displays success or rate-limit exceeded response
- Color-based response feedback
- Minimal and clean UI

## Tech Stack

- React (Vite)
- JavaScript
- HTML / CSS
- Fetch API

## How It Works

- User enters a client ID
- Frontend sends a request with `X-CLIENT-ID` header
- Backend applies rate-limiting logic
- Response is displayed in the UI

## Running the Project Locally

bash
npm install
npm run dev
