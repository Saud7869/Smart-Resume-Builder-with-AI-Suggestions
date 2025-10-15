# Resume Builder Application

A modern, full-stack resume builder application with AI-powered suggestions and PDF export functionality.

## Features

- **Complete Resume Sections**: Personal info, work experience, education, skills, and projects
- **Real-time Preview**: See your resume as you build it
- **AI-Powered Suggestions**: Get personalized recommendations to improve your resume
- **PDF Export**: Download your resume as a professional PDF
- **Modern UI**: Clean, responsive design built with React and Tailwind CSS
- **Data Persistence**: Your progress is automatically saved locally

## Tech Stack

### Frontend
- React 19.2.0
- Tailwind CSS 4.1.14
- Lucide React (Icons)
- HTML2Canvas & jsPDF (PDF generation)
- Axios (HTTP requests)

### Backend
- Node.js
- Express.js
- OpenAI API (GPT-3.5-turbo)
- CORS enabled

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- OpenAI API key (for AI suggestions)

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd resume-builder
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install backend dependencies
   cd backend
   npm install
   
   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the `backend` directory:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=5000
   NODE_ENV=development
   ```
   
   **Note**: Get your OpenAI API key from [OpenAI Platform](https://platform.openai.com/api-keys)

4. **Start the application**
   
   **Terminal 1 - Backend Server:**
   ```bash
   cd backend
   npm start
   ```
   
   **Terminal 2 - Frontend Development Server:**
   ```bash
   cd frontend
   npm start
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Usage

### Building Your Resume

1. **Personal Information**
   - Fill in your name, contact details, and professional summary
   - Add social media links (LinkedIn, GitHub, website)

2. **Work Experience**
   - Add your work history with detailed descriptions
   - Use action verbs and quantify achievements
   - Mark current positions appropriately

3. **Education**
   - List your educational background
   - Include degrees, institutions, and relevant details

4. **Skills**
   - Organize skills by categories
   - Use the quick-add feature for common skills

5. **Projects**
   - Showcase your portfolio projects
   - Include technologies used and live links

### AI Suggestions

- Click "AI Suggestions" to get personalized recommendations
- The AI analyzes your resume content and provides specific improvements
- Suggestions include tips for better formatting, content, and ATS optimization

### Preview & Export

- Use "Preview Resume" to see how your resume looks
- Click "Download PDF" to export your resume as a professional PDF
- The PDF maintains proper formatting and is ready for job applications

## API Endpoints

### Backend API

- `GET /health` - Health check endpoint
- `POST /api/ai-suggestions` - Get AI-powered resume suggestions

### Request Format for AI Suggestions

```json
{
  "resumeData": {
    "personal": { ... },
    "experience": [ ... ],
    "education": [ ... ],
    "skills": [ ... ],
    "projects": [ ... ]
  }
}
```

## Project Structure

```
resume-builder/
├── backend/
│   ├── server.js          # Express server
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables
├── frontend/
│   ├── public/           # Static files
│   ├── src/
│   │   ├── components/   # React components
│   │   │   ├── Header.js
│   │   │   ├── PersonalInfo.js
│   │   │   ├── Experience.js
│   │   │   ├── Education.js
│   │   │   ├── Skills.js
│   │   │   ├── Projects.js
│   │   │   ├── ResumePreview.js
│   │   │   └── AISuggestions.js
│   │   ├── App.js        # Main application component
│   │   ├── App.css       # Custom styles
│   │   └── index.js      # Application entry point
│   ├── package.json      # Frontend dependencies
│   └── tailwind.config.js # Tailwind configuration
└── README.md
```

## Features in Detail

### Data Persistence
- All form data is automatically saved to localStorage
- Your progress is preserved between browser sessions
- No data is sent to external servers (except for AI suggestions)

### Responsive Design
- Mobile-friendly interface
- Optimized for desktop and tablet use
- Clean, professional appearance

### PDF Generation
- High-quality PDF export using HTML2Canvas and jsPDF
- Maintains formatting and styling
- Professional layout suitable for job applications

### AI Integration
- Powered by OpenAI's GPT-3.5-turbo model
- Provides specific, actionable suggestions
- Fallback suggestions if API is unavailable
- Analyzes all resume sections for comprehensive feedback

## Troubleshooting

### Common Issues

1. **Backend server not starting**
   - Check if port 5000 is available
   - Verify all dependencies are installed
   - Check the .env file configuration

2. **AI suggestions not working**
   - Verify your OpenAI API key is correct
   - Check your OpenAI account has sufficient credits
   - Ensure the backend server is running

3. **PDF export issues**
   - Try refreshing the page
   - Check browser console for errors
   - Ensure all required dependencies are installed

4. **Styling issues**
   - Clear browser cache
   - Verify Tailwind CSS is properly configured
   - Check if all CSS files are loading

### Development

To run in development mode with hot reload:

```bash
# Backend with nodemon
cd backend
npm run dev

# Frontend (already has hot reload)
cd frontend
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Review the console for error messages
3. Ensure all dependencies are properly installed
4. Verify your OpenAI API key is valid

---

**Happy Resume Building! 🚀**
