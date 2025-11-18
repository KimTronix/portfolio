# Project Portfolio Dashboard with AI Document Parser

A full-stack web application for managing and analyzing project portfolios using a business analysis framework. Built with Express.js, SQLite, OpenAI, and vanilla JavaScript.

## Features

### Core Features
- **Project Management**: Add, edit, and delete projects with structured business analysis
- **5-Point Analysis Framework**:
  1. Problem Being Solved
  2. Value/Financial Impact
  3. Target Market
  4. Feasibility Assessment
  5. Competition Analysis
- **Persistent Storage**: SQLite database for permanent data storage
- **Export Options**: Export projects as JSON or generate PDF reports
- **Responsive Design**: Mobile-friendly interface with Tailwind CSS

### AI-Powered Features
- **Document Parser**: Upload project documents (PDF, TXT, DOC, DOCX) and let OpenAI automatically extract and populate form fields
- **Smart Extraction**: AI analyzes your document and intelligently extracts relevant project information
- **Auto-Population**: Form fields are automatically filled based on AI analysis
- **Support for Multiple Formats**: PDF, TXT, DOC, DOCX files supported

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure your OpenAI API key:
   - Copy `.env.example` to `.env`
   - Add your OpenAI API key to the `.env` file:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=3000
   ```

## Running the Application

1. Start the server:
```bash
npm start
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

## Using the AI Document Parser

1. Click on "Choose Document" in the AI-Powered Document Parser section
2. Select your project document (PDF, TXT, DOC, or DOCX)
3. Click "Parse with AI"
4. Wait for the AI to analyze your document (usually 5-10 seconds)
5. Review the auto-populated form fields
6. Make any necessary adjustments
7. Click "Add New Project" to save

## Development Mode

For auto-restart on file changes:
```bash
npm run dev
```

## Project Structure

```
thePortfolio/
├── server.js          # Express server with API endpoints
├── portfolio.html     # Frontend single-page application
├── package.json       # Project dependencies
├── portfolio.db       # SQLite database (created automatically)
└── README.md         # This file
```

## API Endpoints

- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

## Database

The application uses SQLite for data persistence. The database file `portfolio.db` is created automatically when you first run the server.

### Database Schema

```sql
CREATE TABLE projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    problem TEXT NOT NULL,
    value TEXT NOT NULL,
    market TEXT NOT NULL,
    feasibility TEXT NOT NULL,
    competition TEXT NOT NULL,
    timestamp INTEGER
);
```

## Technologies Used

- **Backend**: Express.js, SQLite3
- **Frontend**: Vanilla JavaScript, Tailwind CSS
- **PDF Generation**: jsPDF, html2canvas

## Notes

- All data is stored in the SQLite database file `portfolio.db`
- The database file persists between server restarts
- Make sure to backup your `portfolio.db` file regularly

## License

ISC
