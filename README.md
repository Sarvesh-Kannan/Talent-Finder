# Talent Finder

A full-stack application for managing and hiring candidates. This application helps you identify the best candidates from a pool of applicants based on various criteria such as education, experience, skills, and salary expectations.

## Features

- **Dashboard**: Overview of candidate pool with key metrics
- **Candidate List**: Browse and filter all candidates with advanced filtering options
- **Candidate Detail**: In-depth view of each candidate's profile
- **Top Candidates**: View the highest-scoring candidates based on our ranking algorithm
- **Analytics**: Visual representations of candidate data

## Technology Stack

### Backend
- Node.js
- Express.js
- RESTful API

### Frontend
- React
- Vite
- Tailwind CSS
- Material UI Icons
- React Router

## Scoring Algorithm

Candidates are scored based on:
- Education level (Doctorate, Master's, Bachelor's, etc.)
- School prestige (Top 25, Top 50)
- GPA
- Work experience (quantity and relevance)
- Technical skills
- Salary expectations

## Getting Started

### Prerequisites
- Node.js (v20.19+ recommended)
- npm or yarn

### Installation

1. Clone the repository:
```
git clone https://github.com/Sarvesh-Kannan/Talent-Finder.git
cd Talent-Finder
```

2. Install dependencies for both server and client:
```
# Server dependencies
cd server
npm install

# Client dependencies
cd ../client
npm install
```

3. Start the server:
```
cd ../server
npm start
```

4. In a separate terminal, start the client:
```
cd ../client
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal)

## Project Structure

```
candidate-hiring-portal/
├── client/                 # Frontend React application
│   ├── public/             # Public assets
│   ├── src/                # Source files
│   │   ├── components/     # React components
│   │   ├── services/       # API services
│   │   ├── App.jsx         # Main App component
│   │   └── main.jsx        # Entry point
│   ├── index.html          # HTML template
│   └── package.json        # Frontend dependencies
├── server/                 # Backend Node.js/Express application
│   ├── index.js            # Server entry point
│   └── package.json        # Backend dependencies
└── form-submissions.json   # Sample candidate data
```

## License

This project is licensed under the MIT License. 